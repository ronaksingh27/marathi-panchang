package panchang

import com.jyotishcalc.engine.*
import java.io.File
import java.time.*

/** Minimal JSON writer (no dependencies). */
class J {
    private val sb = StringBuilder()
    private fun esc(s: String) = s.replace("\\", "\\\\").replace("\"", "\\\"")
    fun raw(s: String) = apply { sb.append(s) }
    fun str(s: String?) = apply { if (s == null) sb.append("null") else sb.append('"').append(esc(s)).append('"') }
    override fun toString() = sb.toString()
}

/** Local IST time, rounded to the nearest minute: "2027-01-14T15:13". */
fun t(i: Instant?): String? = i?.plusSeconds(30)?.atZone(IST)?.toLocalDateTime()?.withSecond(0)?.withNano(0)?.toString()
fun q(i: Instant?) = t(i)?.let { "\"$it\"" } ?: "null"
fun span(s: Span2?) = if (s == null) "null" else "[${q(s.first)},${q(s.second)}]"

fun main(args: Array<String>) {
    val root = File(args.getOrElse(0) { "." })
    val ephe = args.getOrElse(1) { "../JyotishCalc/app/src/main/assets/ephe" }
    val year = 2027
    val outFrom = LocalDate.of(2026, 12, 1)
    val outTo = LocalDate.of(2027, 12, 31)

    val eph = SwissEphemeris(ephe)
    val cfg = CalcConfig(ayanamsa = Ayanamsa.LAHIRI)
    System.err.println("Swiss Ephemeris ${SwissEph.version()}, ephe=$ephe")

    val cities = File(root, "data/cities.tsv").readLines().filter { it.isNotBlank() && !it.startsWith("#") }.map {
        val c = it.split('\t')
        City(c[0], c[1], c[2], c[3].toDouble(), c[4].toDouble(), c[5].toInt(), c[6] == "1")
    }

    val tr = Transitions(eph, cfg, Instant.parse("2026-09-01T00:00:00Z"), Instant.parse("2028-03-01T00:00:00Z"))
    System.err.println("transitions: ${tr.tithi.size} tithi, ${tr.months.size} months")

    val days = cities.associate { c -> c.slug to buildDays(eph, cfg, c, LocalDate.of(2026, 10, 1), LocalDate.of(2028, 1, 31)) }
    val fe = FestivalEngine(tr, days, year)

    // ---- festivals per city ----
    val festByCity = HashMap<String, MutableMap<LocalDate, MutableList<String>>>()
    fun mark(city: String, d: LocalDate, slug: String) = festByCity.getOrPut(city) { HashMap() }.getOrPut(d) { ArrayList() }.add(slug)

    fun cityFestJson(cf: CityFest, extra: String = ""): String = buildString {
        append("{\"date\":\"${cf.date}\",\"tithi\":${span(cf.tithi)}")
        if (cf.note != null) append(",\"note\":\"${cf.note}\"")
        append(",\"m\":[")
        append(cf.muhurat.joinToString(",") { m -> "{\"k\":\"${m.key}\",\"s\":${span(m.span)},\"at\":${q(m.at)}}" })
        append("]$extra}")
    }

    val fj = StringBuilder("{\"year\":$year,\"festivals\":[")
    val festEntries = ArrayList<String>()
    fun addFest(slug: String, type: String, per: Map<String, CityFest?>) {
        per.forEach { (c, cf) -> if (cf != null) mark(c, cf.date, slug) }
        festEntries += "{\"slug\":\"$slug\",\"type\":\"$type\",\"cities\":{" +
            per.entries.filter { it.value != null }.joinToString(",") { (c, cf) -> "\"$c\":${cityFestJson(cf!!)}" } + "}}"
    }
    addFest("makar-sankranti", "festival", cities.associate { it.slug to fe.makarSankranti(it.slug) })
    for (f in FESTIVALS) {
        val per = cities.associate { it.slug to fe.festival(f, it.slug) }
        val n = per.values.maxOf { it.size }
        for (k in 0 until n) addFest(if (n == 1) f.slug else "${f.slug}-${k + 1}", "festival", per.mapValues { it.value.getOrNull(k) })
    }
    // Ekadashis: list per city, aligned by occurrence order.
    val eka = cities.associate { it.slug to fe.ekadashis(it.slug) }
    val ref = eka.getValue("mumbai")
    val ekaJson = ref.indices.joinToString(",") { i ->
        val e = ref[i]
        cities.forEach { c -> eka.getValue(c.slug).getOrNull(i)?.let { mark(c.slug, it.fest.date, "ekadashi:${it.name}") } }
        "{\"name\":\"${e.name}\",\"krishna\":${e.krishna},\"month\":${e.month},\"adhik\":${e.adhik},\"cities\":{" +
            cities.mapNotNull { c -> eka.getValue(c.slug).getOrNull(i)?.let { "\"${c.slug}\":${cityFestJson(it.fest)}" } }.joinToString(",") + "}}"
    }
    for (name in listOf("devshayani", "prabodhini")) {
        val idx = ref.indexOfFirst { it.name == name }
        addFest(if (name == "devshayani") "ashadhi-ekadashi" else "kartiki-ekadashi", "festival",
            cities.associate { c -> c.slug to eka.getValue(c.slug).getOrNull(idx)?.fest })
    }
    val sank = cities.associate { it.slug to fe.sankashtis(it.slug) }
    val sankJson = sank.getValue("mumbai").indices.joinToString(",") { i ->
        val pm = sank.getValue("mumbai")[i].second
        cities.forEach { c -> sank.getValue(c.slug).getOrNull(i)?.let { mark(c.slug, it.first.date, "sankashti") } }
        "{\"month\":$pm,\"cities\":{" + cities.mapNotNull { c -> sank.getValue(c.slug).getOrNull(i)?.let { (cf, _) ->
            "\"${c.slug}\":${cityFestJson(cf, ",\"angaraki\":${cf.date.dayOfWeek == DayOfWeek.TUESDAY}")}" } }.joinToString(",") + "}}"
    }
    val fn = cities.associate { it.slug to fe.fullNew(it.slug) }
    val fnJson = fn.getValue("mumbai").indices.joinToString(",") { i ->
        val (idx, _, m) = fn.getValue("mumbai")[i]
        cities.forEach { c -> fn.getValue(c.slug).getOrNull(i)?.let { mark(c.slug, it.second.date, if (it.first == 14) "purnima" else "amavasya") } }
        "{\"tithi\":$idx,\"month\":${m.nameIdx},\"adhik\":${m.adhik},\"cities\":{" + cities.mapNotNull { c ->
            fn.getValue(c.slug).getOrNull(i)?.let { "\"${c.slug}\":${cityFestJson(it.second)}" } }.joinToString(",") + "}}"
    }
    // ---- Gauri, monthly vrats, shraddha, Shravan days, vivah / griha pravesh ----
    val mf = MuhurtaFinder(tr, fe, year, ref)
    addFest("gauri-avahan", "festival", cities.associate { it.slug to mf.gauri(it.slug, 16) })
    addFest("gauri-visarjan", "festival", cities.associate { it.slug to mf.gauri(it.slug, 18) })
    val LIST_CITIES = listOf("mumbai", "pune", "nagpur")
    fun vratJson(key: String, tithis: List<Int>, win: Win): String {
        val per = cities.associate { c -> c.slug to tithis.flatMap { fe.everyTithi(c.slug, it, win) }.sortedBy { it.first.date } }
        per.forEach { (c, l) -> l.forEach { mark(c, it.first.date, key) } }
        val refL = per.getValue("mumbai")
        return refL.indices.joinToString(",") { i ->
            "{\"tithi\":${refL[i].second.idx},\"month\":${refL[i].second.month.nameIdx},\"cities\":{" +
                LIST_CITIES.mapNotNull { c -> per.getValue(c).getOrNull(i)?.let { "\"$c\":${cityFestJson(it.first)}" } }.joinToString(",") + "}}"
        }
    }
    val vratsJson = "{\"pradosh\":[${vratJson("pradosh", listOf(12, 27), Win.PRADOSH)}],\"vinayaki\":[${vratJson("vinayaki", listOf(3), Win.MADHYAHNA)}],\"shivratri\":[${vratJson("masik-shivratri", listOf(28), Win.NISHITA)}]}"
    val shr = LIST_CITIES.associateWith { mf.shraddha(it) }
    val shrJson = shr.getValue("mumbai").indices.joinToString(",") { i ->
        "{\"tithi\":${shr.getValue("mumbai")[i].first},\"cities\":{" + LIST_CITIES.joinToString(",") { c -> "\"$c\":${cityFestJson(shr.getValue(c)[i].second)}" } + "}}"
    }
    cities.forEach { c -> mf.shraddha(c.slug).forEach { (_, cf) -> mark(c.slug, cf.date, "shraddha") } }
    val (mon, tue) = mf.shravan("mumbai")
    cities.forEach { c -> val (m2, t2) = mf.shravan(c.slug); m2.forEach { mark(c.slug, it, "shravan-somvar") }; t2.forEach { mark(c.slug, it, "mangalagaur") } }
    fun mJson(l: List<MuhurtaFinder.MDay>) = l.joinToString(",") { md ->
        "{\"date\":\"${md.date}\",\"w\":[" + md.windows.joinToString(",") { "[${q(it.start)},${q(it.end)},${it.nak},${it.tithi}]" } + "]}"
    }
    val vivah = mf.find("mumbai", mf.VIVAH); val griha = mf.find("mumbai", mf.GRIHA)
    System.err.println("vivah days: ${vivah.size}, griha pravesh days: ${griha.size}")
    fj.append(festEntries.joinToString(",\n")).append("],\n\"vrats\":").append(vratsJson)
        .append(",\n\"shraddha\":[").append(shrJson).append("],\n\"shravan\":{\"mondays\":[${mon.joinToString(",") { "\"$it\"" }}],\"tuesdays\":[${tue.joinToString(",") { "\"$it\"" }}]}")
        .append(",\n\"vivah\":[").append(mJson(vivah)).append("],\n\"griha\":[").append(mJson(griha)).append("],\n\"ekadashi\":[").append(ekaJson)
        .append("],\n\"sankashti\":[").append(sankJson).append("],\n\"purnimaAmavasya\":[").append(fnJson).append("],\n")
    fj.append("\"months\":[" + tr.months.filter { it.end.atZone(IST).year >= 2026 && it.start.atZone(IST).year <= 2027 }.joinToString(",") {
        "{\"i\":${it.nameIdx},\"adhik\":${it.adhik},\"shaka\":${it.shaka},\"start\":${q(it.start)},\"end\":${q(it.end)}}" } + "]}")
    File(root, "data/festivals-$year.json").writeText(fj.toString())

    // ---- per city per month ----
    for (c in cities) {
        val dir = File(root, "data/${c.slug}").apply { mkdirs() }
        days.getValue(c.slug).filter { !it.date.isBefore(outFrom) && !it.date.isAfter(outTo) }.groupBy { YearMonth.from(it.date) }.forEach { (ym, list) ->
            val body = list.joinToString(",\n") { d -> dayJson(tr, d, festByCity[c.slug]?.get(d.date).orEmpty()) }
            File(dir, "$ym.json").writeText("{\"city\":\"${c.slug}\",\"month\":\"$ym\",\"days\":[\n$body\n]}")
        }
    }
    System.err.println("done: ${cities.size} cities")
}

fun dayJson(tr: Transitions, d: Day, fest: List<String>): String {
    fun list(l: List<Transitions.Change>, key: String) =
        tr.spans(l, key, d.rise, d.rise2).joinToString(",", "[", "]") { (i, e) -> "[$i,${q(e)}]" }
    val m = tr.monthAt(d.rise)!!
    val sv = ((m.shaka + 12) % 60).let { if (it == 0) 60 else it }
    val b = d.base
    return "{\"d\":\"${d.date}\",\"w\":${d.date.dayOfWeek.value % 7}," +
        "\"sr\":${q(d.rise)},\"ss\":${q(d.set)},\"sr2\":${q(d.rise2)},\"mr\":${q(d.moonrise)},\"mset\":${q(d.moonset)}," +
        "\"t\":${list(tr.tithi, "tithi")},\"n\":${list(tr.nakshatra, "nakshatra")},\"y\":${list(tr.yoga, "yoga")},\"k\":${list(tr.karana, "karana")}," +
        "\"mrs\":${list(tr.moonSign, "moonSign")},\"srs\":${tr.valueAt(tr.sunSign, "sunSign", d.rise)}," +
        "\"mo\":{\"i\":${m.nameIdx},\"a\":${m.adhik}},\"sk\":${m.shaka},\"sv\":$sv," +
        "\"rk\":${span(b.rahuKaal.start to b.rahuKaal.end)},\"yg\":${span(b.yamaganda.start to b.yamaganda.end)}," +
        "\"gk\":${span(b.gulika.start to b.gulika.end)},\"ab\":${span(b.abhijit.start to b.abhijit.end)}," +
        "\"cg\":[${b.choghadiya.joinToString(",") { "[\"${it.name}\",${q(it.span.start)},${q(it.span.end)}]" }}],\"bm\":${span(d.brahma)},\"dm\":[${d.dur.joinToString(",") { span(it) }}]," +
        "\"f\":[${fest.distinct().joinToString(",") { "\"$it\"" }}]}"
}
