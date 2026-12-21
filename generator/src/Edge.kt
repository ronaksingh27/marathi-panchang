package panchang

import com.jyotishcalc.engine.*
import java.time.Instant
import kotlin.system.exitProcess

/** Edge checks that need the engine: adhik maas detection (2026 has Adhik Jyeshtha, 17 May – 15 Jun). */
fun edgeMain(ephe: String) {
    val tr = Transitions(SwissEphemeris(ephe), CalcConfig(), Instant.parse("2026-02-01T00:00:00Z"), Instant.parse("2026-09-01T00:00:00Z"))
    val adhik = tr.months.filter { it.adhik }
    val ok = adhik.size == 1 && adhik[0].nameIdx == 2 && adhik[0].start.atZone(IST).toLocalDate().toString() == "2026-05-17"
    println("adhik months 2026: " + adhik.joinToString { "${it.nameIdx} ${it.start.atZone(IST).toLocalDate()}..${it.end.atZone(IST).toLocalDate()}" } + if (ok) "  OK" else "  FAIL")
    if (!ok) exitProcess(1)
}

object Edge { @JvmStatic fun main(a: Array<String>) = edgeMain(a[0]) }
