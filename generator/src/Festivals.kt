package panchang

import java.time.*

/** Day windows used by classical festival rules (Dharmasindhu / Nirnayasindhu style). */
enum class Win { SUNRISE, PURVAHNA, MADHYAHNA, APARAHNA, PRADOSH, NISHITA, ARUNODAYA, MOONRISE }

typealias Span2 = Pair<Instant, Instant>

fun Day.window(w: Win): Span2 = when (w) {
    Win.SUNRISE -> rise to rise.plusSeconds(1)
    Win.PURVAHNA -> dayPart(0.0, 0.5)            // forenoon: sunrise to mid-day
    Win.MADHYAHNA -> dayPart(2 / 5.0, 3 / 5.0)   // 3rd of the 5 parts of daytime
    Win.APARAHNA -> dayPart(3 / 5.0, 4 / 5.0)    // 4th of the 5 parts
    Win.PRADOSH -> nightPart(0.0, 1 / 5.0)       // first 3 of the 15 night muhurtas
    Win.NISHITA -> nightPart(7 / 15.0, 8 / 15.0) // 8th night muhurta (midnight)
    Win.ARUNODAYA -> rise.minusSeconds(96 * 60) to rise // 4 ghatis before sunrise
    Win.MOONRISE -> (moonrise ?: rise) to (moonrise ?: rise).plusSeconds(1)
}

fun overlap(a: Span2, b: Span2): Long {
    val s = maxOf(a.first, b.first); val e = minOf(a.second, b.second)
    return maxOf(0, Duration.between(s, e).seconds)
}
fun intersect(a: Span2, b: Span2): Span2? {
    val s = maxOf(a.first, b.first); val e = minOf(a.second, b.second)
    return if (s.isBefore(e)) s to e else null
}
/** [a] minus all [cuts]; returns the remaining pieces. */
fun subtract(a: Span2, cuts: List<Span2>): List<Span2> {
    var pieces = listOf(a)
    for (c in cuts) pieces = pieces.flatMap { p ->
        if (overlap(p, c) == 0L) listOf(p)
        else listOfNotNull(
            if (p.first.isBefore(c.first)) p.first to c.first else null,
            if (c.second.isBefore(p.second)) c.second to p.second else null,
        )
    }
    return pieces.filter { Duration.between(it.first, it.second).seconds >= 60 }
}

data class Muhurat(val key: String, val span: Span2?, val at: Instant? = null)
data class CityFest(val date: LocalDate, val tithi: Span2, val muhurat: List<Muhurat>, val note: String? = null)

/**
 * Picks the civil day for a tithi under a window rule ("vyapti"): the day whose window the tithi
 * covers most. Ties (the tithi covers the window on both days) go to [preferFirst].
 * With no coverage on any day (a kshaya case), the day on which the tithi begins is used.
 */
fun pickDay(days: List<Day>, span: Span2, w: Win, preferFirst: Boolean = true): Pair<Day, String?> {
    val cand = days.filter { it.rise2.isAfter(span.first.minusSeconds(86400)) && it.prevSunset.isBefore(span.second.plusSeconds(86400)) }
    if (w == Win.SUNRISE || w == Win.MOONRISE) {
        val hits = cand.filter { val p = it.window(w).first; !p.isBefore(span.first) && p.isBefore(span.second) }
        if (hits.size == 1) return hits[0] to null
        if (hits.size >= 2) return (if (preferFirst) hits.first() else hits.last()) to "vriddhi"
        if (w == Win.MOONRISE) {   // no moonrise inside the tithi: use the night it covers most
            val best = cand.maxBy { overlap(it.set to it.rise2, span) }
            return best to "no-moonrise"
        }
        val d = cand.first { !span.first.isBefore(it.rise) && span.first.isBefore(it.rise2) }
        return d to "kshaya"
    }
    val scored = cand.map { it to overlap(it.window(w), span) }.filter { it.second > 0 }
    if (scored.isEmpty()) {
        val d = cand.first { !span.first.isBefore(it.rise) && span.first.isBefore(it.rise2) }
        return d to "no-vyapti"
    }
    val max = scored.maxOf { it.second }
    val top = scored.filter { max - it.second <= 60 }
    return (if (preferFirst) top.first() else top.last()).first to (if (top.size > 1) "both-days" else null)
}

data class FestDef(
    val slug: String, val month: Int, val tithi: Int, val win: Win, val preferFirst: Boolean = true,
    val kind: String = "festival",
)

val FESTIVALS = listOf(
    FestDef("gudi-padwa", 0, 0, Win.SUNRISE),
    FestDef("ram-navami", 0, 8, Win.MADHYAHNA),
    FestDef("hanuman-jayanti", 0, 14, Win.SUNRISE),
    FestDef("akshaya-tritiya", 1, 2, Win.PURVAHNA),
    FestDef("guru-purnima", 3, 14, Win.SUNRISE),
    FestDef("nag-panchami", 4, 4, Win.SUNRISE),
    FestDef("raksha-bandhan", 4, 14, Win.APARAHNA),
    FestDef("krishna-janmashtami", 4, 22, Win.NISHITA),
    FestDef("ganesh-chaturthi", 5, 3, Win.MADHYAHNA),
    FestDef("anant-chaturdashi", 5, 13, Win.SUNRISE),
    FestDef("navratri", 6, 0, Win.SUNRISE),
    FestDef("dussehra", 6, 9, Win.APARAHNA),
    FestDef("kojagiri-purnima", 6, 14, Win.NISHITA),
    FestDef("dhanteras", 6, 27, Win.PRADOSH),
    FestDef("narak-chaturdashi", 6, 28, Win.ARUNODAYA),
    FestDef("lakshmi-pujan", 6, 29, Win.PRADOSH),
    FestDef("diwali-padwa", 7, 0, Win.SUNRISE),
    FestDef("bhaubeej", 7, 1, Win.APARAHNA),
    FestDef("tulsi-vivah", 7, 11, Win.SUNRISE),
    FestDef("maha-shivratri", 10, 28, Win.NISHITA),
    FestDef("holi", 11, 14, Win.PRADOSH),
    FestDef("vat-purnima", 2, 14, Win.SUNRISE),
    FestDef("hartalika", 5, 2, Win.SUNRISE),
    FestDef("rangpanchami", 11, 19, Win.SUNRISE),
    FestDef("datta-jayanti", 8, 14, Win.PRADOSH),
    FestDef("shivjayanti-tithi", 11, 17, Win.SUNRISE),
)

/** Ekadashi names by (amanta month, paksha). Krishna-paksha names follow the purnimanta month (amanta + 1). */
val EKADASHI_SHUKLA = listOf("kamada", "mohini", "nirjala", "devshayani", "shravana-putrada", "parivartini",
    "papankusha", "prabodhini", "mokshada", "pausha-putrada", "jaya", "amalaki")
val EKADASHI_KRISHNA_PURNIMANTA = listOf("papmochani", "varuthini", "apara", "yogini", "kamika", "aja", "indira",
    "rama", "utpanna", "saphala", "shattila", "vijaya")   // index = purnimanta month (Chaitra = 0)

fun ekadashiName(month: Int, adhik: Boolean, krishna: Boolean): String = when {
    adhik -> if (krishna) "parama" else "padmini"
    krishna -> EKADASHI_KRISHNA_PURNIMANTA[(month + 1) % 12]
    else -> EKADASHI_SHUKLA[month]
}

class FestivalEngine(val tr: Transitions, val days: Map<String, List<Day>>, val year: Int) {
    private val bhadra: List<Span2> = run {
        // Vishti karana = movable karana #7: karana index k with (k-1) % 7 == 6, k in 1..56.
        tr.karana.zipWithNext().filter { (a, _) -> a.to in 1..56 && (a.to - 1) % 7 == 6 }.map { (a, b) -> a.at to b.at }
    }
    fun bhadraIn(s: Span2) = bhadra.filter { overlap(it, s) > 0 }

    private fun inYear(d: LocalDate) = d.year == year
    private val lo = days.values.first().first().rise.plusSeconds(3 * 86400)
    private val hi = days.values.first().last().rise.minusSeconds(3 * 86400)
    private val spans = tr.tithiSpans.filter { it.start.isAfter(lo) && it.end.isBefore(hi) }
    fun spansAll() = spans
    fun daysOf(city: String) = days.getValue(city)
    fun nextDay(ds: List<Day>, d: Day) = next(ds, d)

    private fun spansFor(month: Int, tithi: Int) =
        spans.filter { it.idx == tithi && it.month.nameIdx == month && !it.month.adhik }

    fun festival(f: FestDef, city: String): List<CityFest> {
        val ds = days.getValue(city)
        return spansFor(f.month, f.tithi).mapNotNull { ts ->
            val span = ts.start to ts.end
            var (d, note) = pickDay(ds, span, f.win, f.preferFirst)
            if (f.slug == "raksha-bandhan") {
                // Bhadra covers the whole day: if purnima holds for 3+ muhurtas after the next sunrise, tie rakhi then.
                val m = muhurats(f.slug, d, span, ds)
                val nd = next(ds, d)
                if (m.first().span == null && Duration.between(nd.rise, span.second).seconds >= nd.dayLen * 3 / 15) {
                    if (!inYear(nd.date)) return@mapNotNull null
                    return@mapNotNull CityFest(nd.date, span, listOf(Muhurat("rakhi", nd.rise to span.second)), "bhadra-next-day")
                }
            }
            if (f.slug == "krishna-janmashtami") {
                // Smarta rule: if the day with Ashtami at sunrise has Rohini at nishita, that day wins (Ashtami-Rohini yoga).
                val udaya = pickDay(ds, span, Win.SUNRISE).first
                val nw = udaya.window(Win.NISHITA)
                val mid = Instant.ofEpochSecond((nw.first.epochSecond + nw.second.epochSecond) / 2)
                if (udaya != d && tr.valueAt(tr.nakshatra, "nakshatra", mid) == 3) {
                    if (!inYear(udaya.date)) return@mapNotNull null
                    return@mapNotNull CityFest(udaya.date, span, listOf(Muhurat("nishita", nw)), "rohini-at-nishita")
                }
            }
            if (!inYear(d.date)) return@mapNotNull null
            val ms = muhurats(f.slug, d, span, ds)
            if (f.slug == "holi" && ms.first().key == "holika-bhadra") note = "bhadra"
            CityFest(d.date, span, ms, note)
        }
    }

    private fun next(ds: List<Day>, d: Day) = ds[ds.indexOf(d) + 1]
    private fun prev(ds: List<Day>, d: Day) = ds[ds.indexOf(d) - 1]

    private fun muhurats(slug: String, d: Day, t: Span2, ds: List<Day>): List<Muhurat> {
        fun w(win: Win, key: String = win.name.lowercase()) = Muhurat(key, intersect(d.window(win), t))
        return when (slug) {
            "ram-navami", "ganesh-chaturthi" -> listOf(w(Win.MADHYAHNA))
            "akshaya-tritiya" -> listOf(w(Win.PURVAHNA))
            "krishna-janmashtami", "maha-shivratri", "kojagiri-purnima" -> listOfNotNull(
                w(Win.NISHITA), if (slug == "kojagiri-purnima") Muhurat("moonrise", null, d.moonrise) else null)
            "dhanteras", "lakshmi-pujan" -> listOf(w(Win.PRADOSH))
            "narak-chaturdashi" -> listOf(w(Win.ARUNODAYA, "abhyanga"), Muhurat("moonrise", null, d.moonrise))
            "bhaubeej" -> listOf(w(Win.APARAHNA))
            "dussehra" -> listOf(Muhurat("vijay", intersect(d.dayPart(10 / 15.0, 11 / 15.0), t)), w(Win.APARAHNA))
            "navratri" -> listOf(Muhurat("ghatasthapana", intersect(d.dayPart(0.0, 1 / 3.0), t)),
                Muhurat("abhijit", intersect(d.base.abhijit.start to d.base.abhijit.end, t)))
            "raksha-bandhan" -> {
                // Thread-tying while purnima lasts, outside bhadra, from sunrise to the end of pradosh.
                val whole = d.rise to d.nightPart(0.0, 1 / 5.0).second
                val ok = intersect(whole, t)?.let { subtract(it, bhadraIn(it)) }.orEmpty()
                listOf(Muhurat("rakhi", ok.maxByOrNull { Duration.between(it.first, it.second) })) +
                    bhadraIn(whole).take(1).map { Muhurat("bhadra-end", null, it.second) }
            }
            "holi" -> {
                val pr = intersect(d.window(Win.PRADOSH), t)
                val ok = pr?.let { subtract(it, bhadraIn(it)) }.orEmpty()
                if (ok.isNotEmpty()) listOf(Muhurat("holika", ok.first()))
                else {
                    // Bhadra covers all of pradosh. Show pradosh and when bhadra ends; local custom decides (see methodology).
                    listOf(Muhurat("holika-bhadra", pr)) + bhadraIn(d.set to d.rise2).take(1).map { Muhurat("bhadra-end", null, it.second) }
                }
            }
            "tulsi-vivah" -> listOf(Muhurat("pradosh", d.window(Win.PRADOSH)))
            "datta-jayanti" -> listOf(w(Win.PRADOSH))
            "vat-purnima", "hartalika" -> listOf(Muhurat("purvahna", intersect(d.window(Win.PURVAHNA), t) ?: d.window(Win.PURVAHNA)))
            else -> listOf(Muhurat("sunrise", null, d.rise))   // udaya-tithi festivals
        }
    }

    fun makarSankranti(city: String): CityFest? {
        val ds = days.getValue(city)
        val tc = tr.sunSign.firstOrNull { it.to == 9 && it.at.atZone(IST).year == year } ?: return null
        val d0 = ds.first { !tc.at.isBefore(it.rise.minusSeconds(86400)) && it.date == tc.at.atZone(IST).toLocalDate() }
        // Before sunset: punya kaal from the ingress to sunset. After sunset: next day, sunrise to madhyahna.
        // Before sunset: punya kaal 16 ghatis after the ingress (within daylight), maha punya the first 5 ghatis.
        // After sunset: the next day's daylight is punya kaal, its first 5 ghatis maha punya kaal.
        val g = 24 * 60L
        return if (tc.at.isBefore(d0.set)) {
            val from = maxOf(tc.at, d0.rise)
            CityFest(d0.date, tc.at to tc.at, listOf(Muhurat("sankranti", null, tc.at),
                Muhurat("punya", from to minOf(from.plusSeconds(16 * g), d0.set)), Muhurat("mahapunya", from to minOf(from.plusSeconds(5 * g), d0.set))))
        } else {
            val d1 = next(ds, d0)
            CityFest(d1.date, tc.at to tc.at, listOf(Muhurat("sankranti", null, tc.at), Muhurat("punya", d1.rise to d1.set),
                Muhurat("mahapunya", d1.rise to d1.rise.plusSeconds(5 * g))), "after-sunset")
        }
    }

    data class Ekadashi(val name: String, val krishna: Boolean, val month: Int, val adhik: Boolean, val fest: CityFest)

    /** Smarta rule: ekadashi at sunrise; first day if it touches two sunrises; the day it falls in if it touches none. */
    fun ekadashis(city: String): List<Ekadashi> {
        val ds = days.getValue(city)
        return spans.withIndex().filter { it.value.idx == 10 || it.value.idx == 25 }.mapNotNull { (i, ts) ->
            var (d, note) = pickDay(ds, ts.start to ts.end, Win.SUNRISE, true)
            val dw = spans.getOrNull(i + 1) ?: return@mapNotNull null
            // Dwadashi kshaya: if Dwadashi is over before the next sunrise, parana would fall outside it,
            // so the fast moves to the previous day (the day Ekadashi begins) and parana is on this day.
            if (!dw.end.isAfter(next(ds, d).rise) && ts.start.isAfter(prev(ds, d).rise)) { d = prev(ds, d); note = "dwadashi-kshaya" }
            if (!inYear(d.date)) return@mapNotNull null
            val hariVasaraEnd = dw.start.plusSeconds(Duration.between(dw.start, dw.end).seconds / 4)
            val nd = next(ds, d)
            // Parana: in dwadashi, after hari vasara; the first of pratahkaal / before madhyahna / daytime
            // that leaves at least 30 minutes.
            val parana = listOf(nd.dayPart(0.0, 1 / 5.0), nd.dayPart(0.0, 2 / 5.0), nd.rise to nd.set).firstNotNullOfOrNull { w ->
                val s0 = maxOf(w.first, hariVasaraEnd, dw.start); val e0 = minOf(w.second, dw.end)
                if (Duration.between(s0, e0).toMinutes() >= 30) s0 to e0 else null
            }
            val krishna = ts.idx == 25
            Ekadashi(ekadashiName(ts.month.nameIdx, ts.month.adhik, krishna), krishna, ts.month.nameIdx, ts.month.adhik,
                CityFest(d.date, ts.start to ts.end, listOf(
                    Muhurat("parana", parana),
                    Muhurat("harivasara-end", null, hariVasaraEnd)), note))
        }
    }

    /** Sankashti: Krishna chaturthi in force at moonrise. */
    fun sankashtis(city: String): List<Pair<CityFest, Int>> {
        val ds = days.getValue(city)
        return spans.filter { it.idx == 18 }.mapNotNull { ts ->
            val (d, note) = pickDay(ds, ts.start to ts.end, Win.MOONRISE)
            if (!inYear(d.date)) return@mapNotNull null
            CityFest(d.date, ts.start to ts.end, listOf(Muhurat("moonrise", null, d.moonrise)), note) to ((ts.month.nameIdx + 1) % 12)
        }
    }

    /** Purnima and Amavasya with the civil day whose sunrise they hold (vrat day noted separately for purnima). */
    fun fullNew(city: String): List<Triple<Int, CityFest, Transitions.LunarMonth>> {
        val ds = days.getValue(city)
        return spans.filter { it.idx == 14 || it.idx == 29 }.mapNotNull { ts ->
            val (d, note) = pickDay(ds, ts.start to ts.end, Win.SUNRISE)
            if (!inYear(d.date)) return@mapNotNull null
            Triple(ts.idx, CityFest(d.date, ts.start to ts.end, listOf(Muhurat("moonrise", null, d.moonrise)), note), ts.month)
        }
    }
}

// ---------------- Monthly vrats, Shraddha, Shravan days, Gauri ----------------

/** Generic: every occurrence of [tithi] (any month) in the year, by window rule. */
fun FestivalEngine.everyTithi(city: String, tithi: Int, win: Win): List<Pair<CityFest, Transitions.TithiSpan>> {
    val ds = days.getValue(city)
    return spansAll().filter { it.idx == tithi }.mapNotNull { ts ->
        val (d, note) = pickDay(ds, ts.start to ts.end, win)
        if (d.date.year != year) null
        else CityFest(d.date, ts.start to ts.end, listOf(Muhurat(win.name.lowercase(), intersect(d.window(win), ts.start to ts.end))), note) to ts
    }
}
