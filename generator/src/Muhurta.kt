package panchang

import com.jyotishcalc.engine.*
import java.time.*

/**
 * Muhurat dates by the commonly used Muhurta Chintamani rules. We compute the panchang conditions
 * (nakshatra, tithi, karana, yoga, month, combustion, Chaturmas, Kharmas, Holashtak). The lagna for the
 * actual ceremony is left to the family priest, and the site says so.
 */
class MuhurtaFinder(val tr: Transitions, val fe: FestivalEngine, val year: Int, val eka: List<FestivalEngine.Ekadashi>) {
    data class Rules(
        val nak: Set<Int>, val tithi: Set<Int>, val months: Set<Int>?, val noSunSigns: Set<Int>,
        val noWeekdays: Set<DayOfWeek>, val daytimeOnly: Boolean, val chaturmas: Boolean,
    )
    /** Inauspicious yogas: Vishkambha, Atiganda, Shula, Ganda, Vajra, Vyatipata, Parigha, Vaidhriti. */
    val BAD_YOGA = setOf(0, 5, 8, 9, 14, 16, 18, 26)
    /** Tithis avoided: Shukla Pratipada, Shukla Ashtami, Shukla Chaturdashi, Purnima, Krishna Trayodashi and Chaturdashi, Amavasya. */
    val ALL_TITHI = (0..29).toSet() - setOf(0, 7, 13, 14, 27, 28, 29)
    // 0-based nakshatra indices (Ashwini = 0) and tithi indices (Shukla Pratipada = 0, Amavasya = 29).
    val VIVAH = Rules(
        nak = setOf(3, 4, 9, 11, 12, 14, 16, 18, 20, 25, 26),
        tithi = ALL_TITHI,
        months = null, noSunSigns = setOf(8, 11), noWeekdays = emptySet(), daytimeOnly = false, chaturmas = true,
    )
    val GRIHA = Rules(
        nak = setOf(3, 4, 11, 13, 16, 20, 25, 26),
        tithi = ALL_TITHI,
        months = setOf(1, 2, 7, 8, 10, 11), noSunSigns = emptySet(), noWeekdays = setOf(DayOfWeek.TUESDAY, DayOfWeek.SUNDAY), daytimeOnly = false, chaturmas = false,
    )

    data class Window(val start: Instant, val end: Instant, val nak: Int, val tithi: Int)
    data class MDay(val date: LocalDate, val windows: List<Window>)

    private fun sep(a: Double, b: Double) = Math.abs(((a - b + 540) % 360) - 180)
    private fun combust(jd: Double): Boolean {
        val pos = { p: Planet -> tr.eph.position(jd, p, tr.cfg) }
        val sun = pos(Planet.SUN).longitude
        val ju = pos(Planet.JUPITER); val ve = pos(Planet.VENUS)
        return sep(sun, ju.longitude) < 11.0 || sep(sun, ve.longitude) < (if (ve.isRetrograde) 8.0 else 10.0)
    }

    private val chaturmas: Pair<LocalDate, LocalDate>? = run {
        val a = eka.firstOrNull { it.name == "devshayani" }?.fest?.date
        val b = eka.firstOrNull { it.name == "prabodhini" }?.fest?.date
        if (a != null && b != null) a to b else null
    }

    fun find(city: String, r: Rules): List<MDay> {
        val ds = fe.daysOf(city).filter { it.date.year == year }
        return ds.mapNotNull { d ->
            val jd = JulianDay.fromInstant(d.rise)
            val m = tr.monthAt(d.rise) ?: return@mapNotNull null
            if (m.adhik) return@mapNotNull null
            if (r.months != null && m.nameIdx !in r.months) return@mapNotNull null
            if (tr.valueAt(tr.sunSign, "sunSign", d.rise) in r.noSunSigns) return@mapNotNull null
            if (d.date.dayOfWeek in r.noWeekdays) return@mapNotNull null
            if (r.chaturmas && chaturmas != null && !d.date.isBefore(chaturmas.first) && !d.date.isAfter(chaturmas.second)) return@mapNotNull null
            val t0 = tr.valueAt(tr.tithi, "tithi", d.rise)
            if (m.nameIdx == 11 && t0 in 7..14) return@mapNotNull null          // Holashtak
            if (combust(jd)) return@mapNotNull null
            val end = if (r.daytimeOnly) d.set else d.rise2
            // Split [rise, end) at every change of tithi, nakshatra, yoga or karana and test each piece.
            val cuts = (tr.tithi + tr.nakshatra + tr.yoga + tr.karana).map { it.at }
                .filter { it.isAfter(d.rise) && it.isBefore(end) }.sorted()
            val pts = listOf(d.rise) + cuts + listOf(end)
            val win = ArrayList<Window>()
            for ((a, b) in pts.zipWithNext()) {
                val mid = Instant.ofEpochSecond((a.epochSecond + b.epochSecond) / 2)
                val n = tr.valueAt(tr.nakshatra, "nakshatra", mid)
                val t = tr.valueAt(tr.tithi, "tithi", mid)
                val y = tr.valueAt(tr.yoga, "yoga", mid)
                val k = tr.valueAt(tr.karana, "karana", mid)
                val vishti = k in 1..56 && (k - 1) % 7 == 6
                // Gandanta: the first pada of Magha and Mula is avoided.
                val f = tr.eph.position(JulianDay.fromInstant(mid), Planet.MOON, tr.cfg).longitude * 27.0 / 360.0
                val firstPada = (n == 9 || n == 18) && (f - Math.floor(f)) < 0.25
                if (n in r.nak && t in r.tithi && !vishti && y !in BAD_YOGA && !firstPada) {
                    val last = win.lastOrNull()
                    if (last != null && last.end == a && last.nak == n && last.tithi == t) win[win.size - 1] = last.copy(end = b)
                    else win += Window(a, b, n, t)
                }
            }
            val ok = win.filter { Duration.between(it.start, it.end).toMinutes() >= 5 }
            if (ok.isEmpty()) null else MDay(d.date, ok)
        }
    }

    /** Pitru Paksha: Bhadrapada Purnima and amanta Bhadrapada Krishna tithis, by aparahna coverage. */
    fun shraddha(city: String): List<Pair<Int, CityFest>> {
        val ds = fe.daysOf(city)
        return fe.spansAll().filter { it.month.nameIdx == 5 && !it.month.adhik && (it.idx == 14 || it.idx >= 15) && it.start.atZone(IST).year == year }
            .map { ts ->
                val (d, note) = pickDay(ds, ts.start to ts.end, Win.APARAHNA)
                ts.idx to CityFest(d.date, ts.start to ts.end, listOf(
                    Muhurat("kutup", d.dayPart(7 / 15.0, 8 / 15.0)), Muhurat("rohina", d.dayPart(8 / 15.0, 9 / 15.0)),
                    Muhurat("aparahna", d.window(Win.APARAHNA))), note)
            }
    }

    /** Gauri Avahan (Anuradha) and Gauri Visarjan (Mula) in Bhadrapada Shukla: the day with the most daytime in that nakshatra. */
    fun gauri(city: String, nak: Int): CityFest? {
        val ds = fe.daysOf(city)
        val m = tr.months.firstOrNull { it.nameIdx == 5 && !it.adhik && it.start.atZone(IST).year == year } ?: return null
        val full = m.start.plusSeconds(15 * 86400L)
        val cands = ds.filter { it.rise.isAfter(m.start) && it.rise.isBefore(full) }
        val spans = tr.nakshatra.zipWithNext().filter { (a, _) -> a.to == nak }.map { (a, b) -> a.at to b.at }
        val best = cands.map { d -> d to spans.sumOf { overlap(d.rise to d.set, it) } }.filter { it.second > 0 }.maxByOrNull { it.second } ?: return null
        val sp = spans.first { overlap(best.first.rise to best.first.set, it) > 0 }
        return CityFest(best.first.date, sp, listOf(Muhurat(if (nak == 16) "gauri-avahan" else "gauri-visarjan", intersect(best.first.rise to best.first.set, sp))))
    }

    /** Mondays (Shravan Somvar) and Tuesdays (Mangalagaur) of amanta Shravana. */
    fun shravan(city: String): Pair<List<LocalDate>, List<LocalDate>> {
        val ds = fe.daysOf(city).filter { it.date.year == year && tr.monthAt(it.rise)?.let { m -> m.nameIdx == 4 && !m.adhik } == true }
        return ds.filter { it.date.dayOfWeek == DayOfWeek.MONDAY }.map { it.date } to ds.filter { it.date.dayOfWeek == DayOfWeek.TUESDAY }.map { it.date }
    }
}
