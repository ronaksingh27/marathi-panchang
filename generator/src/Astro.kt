package panchang

import com.jyotishcalc.engine.*
import java.time.*

/**
 * Global (place-independent) panchang transitions, found once for the whole range:
 * tithi, nakshatra, yoga, karana and the Sun's sign. Each change is located by an hourly
 * scan and bisection to about 0.1 s, so per-city work is only slicing these lists.
 */
class Transitions(val eph: Ephemeris, val cfg: CalcConfig, from: Instant, to: Instant) {
    data class Change(val at: Instant, val to: Int)   // element index after the change

    private fun sun(jd: Double) = eph.position(jd, Planet.SUN, cfg).longitude
    private fun moon(jd: Double) = eph.position(jd, Planet.MOON, cfg).longitude

    val tithiIdx = { jd: Double -> (norm360(moon(jd) - sun(jd)) / 12.0).toInt().coerceIn(0, 29) }
    val nakIdx = { jd: Double -> (moon(jd) * 27.0 / 360.0).toInt().coerceIn(0, 26) }
    val yogaIdx = { jd: Double -> (norm360(sun(jd) + moon(jd)) * 27.0 / 360.0).toInt().coerceIn(0, 26) }
    val karanaIdx = { jd: Double -> (norm360(moon(jd) - sun(jd)) / 6.0).toInt().coerceIn(0, 59) }
    val sunSignIdx = { jd: Double -> (sun(jd) / 30.0).toInt().coerceIn(0, 11) }
    val moonSignIdx = { jd: Double -> (moon(jd) / 30.0).toInt().coerceIn(0, 11) }

    val jd0 = JulianDay.fromInstant(from)
    val jd1 = JulianDay.fromInstant(to)

    private fun scan(idx: (Double) -> Int, step: Double): List<Change> {
        val out = ArrayList<Change>()
        var t = jd0
        var cur = idx(t)
        while (t < jd1) {
            val t2 = t + step
            val v = idx(t2)
            if (v != cur) {
                var lo = t; var hi = t2
                while ((hi - lo) * 86400 > 0.1) { val m = (lo + hi) / 2; if (idx(m) == cur) lo = m else hi = m }
                out += Change(JulianDay.toInstant(hi), idx(hi))
                cur = idx(hi)
                t = hi
                continue
            }
            t = t2
        }
        return out
    }

    // Steps are well below the shortest possible span of each element.
    val tithi = scan(tithiIdx, 1.0 / 24)
    val nakshatra = scan(nakIdx, 1.0 / 24)
    val yoga = scan(yogaIdx, 1.0 / 24)
    val karana = scan(karanaIdx, 1.0 / 48)
    val sunSign = scan(sunSignIdx, 0.5)
    val moonSign = scan(moonSignIdx, 1.0 / 12)

    val initial = mapOf(
        "tithi" to tithiIdx(jd0), "nakshatra" to nakIdx(jd0), "yoga" to yogaIdx(jd0),
        "karana" to karanaIdx(jd0), "sunSign" to sunSignIdx(jd0), "moonSign" to moonSignIdx(jd0),
    )

    /** Value at instant [t] from a change list. */
    fun valueAt(list: List<Change>, key: String, t: Instant): Int {
        var lo = 0; var hi = list.size - 1; var ans = -1
        while (lo <= hi) { val m = (lo + hi) / 2; if (!list[m].at.isAfter(t)) { ans = m; lo = m + 1 } else hi = m - 1 }
        return if (ans < 0) initial.getValue(key) else list[ans].to
    }

    /** Spans (index, end) in force from [a] until the first one still running at [b]. */
    fun spans(list: List<Change>, key: String, a: Instant, b: Instant): List<Pair<Int, Instant>> {
        val res = ArrayList<Pair<Int, Instant>>()
        var cur = valueAt(list, key, a)
        for (c in list) {
            if (!c.at.isAfter(a)) continue
            res += cur to c.at
            cur = c.to
            if (!c.at.isBefore(b)) break
        }
        return res
    }

    /** New moons = tithi changes into Shukla Pratipada (index 0). */
    val newMoons: List<Instant> = tithi.filter { it.to == 0 }.map { it.at }

    data class LunarMonth(val start: Instant, val end: Instant, val nameIdx: Int, val adhik: Boolean, val shaka: Int)

    /** Amanta months: named by the sidereal sign the Sun enters during the month (Mesha → Chaitra). */
    val months: List<LunarMonth> = run {
        val raw = newMoons.zipWithNext().map { (s, e) ->
            val sStart = valueAt(sunSign, "sunSign", s)
            val sEnd = valueAt(sunSign, "sunSign", e)
            val adhik = sStart == sEnd
            Triple(s to e, if (adhik) (sEnd + 1) % 12 else sEnd, adhik)
        }
        var shaka = -1
        raw.map { (span, name, adhik) ->
            val y = span.first.atZone(IST).year
            if (name == 0 && !adhik) shaka = y - 78
            LunarMonth(span.first, span.second, name, adhik, shaka)
        }.let { list ->
            // Back-fill months before the first Chaitra in range.
            val firstKnown = list.indexOfFirst { it.shaka > 0 }
            list.mapIndexed { i, m -> if (i < firstKnown) m.copy(shaka = list[firstKnown].shaka - 1) else m }
        }
    }

    fun monthAt(t: Instant): LunarMonth? = months.lastOrNull { !it.start.isAfter(t) && it.end.isAfter(t) }

    data class TithiSpan(val idx: Int, val start: Instant, val end: Instant, val month: LunarMonth)

    /** Every complete tithi with its amanta month. */
    val tithiSpans: List<TithiSpan> = tithi.zipWithNext().mapNotNull { (a, b) ->
        val mid = Instant.ofEpochSecond((a.at.epochSecond + b.at.epochSecond) / 2)
        monthAt(mid)?.let { TithiSpan(a.to, a.at, b.at, it) }
    }
}

val IST: ZoneId = ZoneId.of("Asia/Kolkata")

data class City(val slug: String, val en: String, val mr: String, val lat: Double, val lon: Double, val rank: Int, val dayPages: Boolean)

/** Everything for one civil date at one city. */
class Day(
    val date: LocalDate,
    val base: DayPanchang,          // from the JyotishCalc engine (sunrise, Rahu Kaal, Abhijit …)
    val prevSunset: Instant,
    val moonrise: Instant?,
    val moonset: Instant?,
) {
    val rise get() = base.sunrise
    val set get() = base.sunset
    val rise2 get() = base.nextSunrise
    val dayLen get() = Duration.between(rise, set).seconds
    val nightLen get() = Duration.between(set, rise2).seconds
    val prevNightLen get() = Duration.between(prevSunset, rise).seconds
    fun dayPart(a: Double, b: Double) = rise.plusSeconds((dayLen * a).toLong()) to rise.plusSeconds((dayLen * b).toLong())
    fun nightPart(a: Double, b: Double) = set.plusSeconds((nightLen * a).toLong()) to set.plusSeconds((nightLen * b).toLong())

    /** Two muhurtas (1/15 each of the night) before sunrise. */
    val brahma get() = rise.minusSeconds(prevNightLen * 2 / 15) to rise.minusSeconds(prevNightLen / 15)

    /** Dur muhurat: day muhurtas (1..15) by weekday; Tuesday also has the 7th muhurta of the night. */
    val dur: List<Pair<Instant, Instant>> get() {
        val m = when (date.dayOfWeek) {
            DayOfWeek.SUNDAY -> listOf(14); DayOfWeek.MONDAY -> listOf(9, 12); DayOfWeek.TUESDAY -> listOf(4)
            DayOfWeek.WEDNESDAY -> listOf(8); DayOfWeek.THURSDAY -> listOf(6, 12); DayOfWeek.FRIDAY -> listOf(4, 9)
            DayOfWeek.SATURDAY -> listOf(1, 2); else -> emptyList()
        }
        val day = m.map { dayPart((it - 1) / 15.0, it / 15.0) }
        return if (date.dayOfWeek == DayOfWeek.TUESDAY) day + listOf(nightPart(6 / 15.0, 7 / 15.0)) else day
    }
}

fun buildDays(eph: Ephemeris, cfg: CalcConfig, c: City, from: LocalDate, to: LocalDate): List<Day> {
    val out = ArrayList<Day>()
    var d = from
    var prevSet: Instant? = DailyPanchangCalc.compute(eph, from.minusDays(1), c.lat, c.lon, IST, cfg)!!.sunset
    while (!d.isAfter(to)) {
        val p = DailyPanchangCalc.compute(eph, d, c.lat, c.lon, IST, cfg)!!
        val mid = JulianDay.fromInstant(d.atStartOfDay(IST).toInstant())
        val nextMid = d.plusDays(1).atStartOfDay(IST).toInstant()
        fun moon(rsmi: Int) = SwissEph.riseTrans(mid, 1, SwissEph.SEFLG_SWIEPH, rsmi, c.lon, c.lat)
            .takeUnless { it.isNaN() }?.let(JulianDay::toInstant)?.takeIf { it.isBefore(nextMid) }
        out += Day(d, p, prevSet!!, moon(SwissEph.SE_CALC_RISE), moon(SwissEph.SE_CALC_SET))
        prevSet = p.sunset
        d = d.plusDays(1)
    }
    return out
}
