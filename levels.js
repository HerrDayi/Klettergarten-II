/**
 * Levels configuration for the gamified Kletterpark learning environment
 * Focused on the Parallelism Lesson (collinearity of direction vectors, point probe, and planning parallel lines).
 * Immersive emails and task descriptions to encourage independent mathematical thinking.
 * Compact spacing for iPad screens.
 */

const KLETTERPARK_LEVELS = [
    {
        id: 1,
        title: "Level 1: Richtungsvektoren vergleichen (Kollinearität)",
        theme: "Parallelität & Kollinearität",
        email: {
            sender: "Ralf Kletter, Geschäftsführung <geschaeftsfuehrung@kletterfun.de>",
            subject: "Sicherheitsplanung: Parallele Hilfsseile für Einsteiger",
            date: "17. Juni 2026",
            body: `Hallo Planungsteam,
<br>
für die Sicherheit auf unserem Einsteiger-Parcours müssen wir ein zusätzliches Hilfsseil einrichten.
<br>
Das bestehende Hauptseil verläuft zwischen Plattform $A(2|3|2)$ und Plattform $B(8|2|4)$. Das neue Hilfsseil soll zwischen der Plattform $D(2|6|2)$ und einer neuen Plattform $F(14|4|6)$ gespannt werden.
<br>
Wir müssen dem Bauamt nachweisen, dass dieses neue Seil exakt parallel zu dem bestehenden Seil AB verläuft, um die Freigabe zu erhalten.
<br>
Können Sie den genauen Richtungsverlauf (Vektor) des neuen Seils bestimmen und prüfen, ob es parallel zu AB verläuft? Wir müssen dem Amt auch angeben, um welchen Skalierungsfaktor das neue Seil im Vergleich zu AB gestreckt bzw. gestaucht ist.
<br>
Sportliche Grüße,<br>
Ralf Kletter, Geschäftsführer`
        },
        taskDescription: "Stelle den Richtungsvektor $\\vec{v}_{DF}$ für das neue Seil auf und vergleiche ihn mit dem Richtungsvektor von Seil AB. Ermittle den Skalierungsfaktor $k$ und trage die Werte ein.",
        cameraTarget: { x: 8, y: 4.5, z: 3 },
        setup: {
            platforms: [
                { name: 'A', x: 2, y: 3, z: 2 },
                { name: 'B', x: 8, y: 2, z: 4 },
                { name: 'D', x: 2, y: 6, z: 2 }
            ],
            ropes: [
                { name: 'AB', start: 'A', end: 'B' }
            ],
            platformsToShow: [
                { name: 'F', x: 14, y: 4, z: 6, ghost: true }
            ],
            ghostRopes: [
                { start: 'D', end: 'F' }
            ]
        },
        target: {
            platforms: [
                { name: 'F', x: 14, y: 4, z: 6 }
            ],
            ropes: [
                { name: 'DF', start: 'D', end: 'F', color: 'safe' }
            ]
        },
        inputs: [
            { id: 'v_df_x', label: '$v_{DF,x}$ (x-Koordinate des Vektors)', type: 'number', expected: 12 },
            { id: 'v_df_y', label: '$v_{DF,y}$ (y-Koordinate des Vektors)', type: 'number', expected: -2 },
            { id: 'v_df_z', label: '$v_{DF,z}$ (z-Koordinate des Vektors)', type: 'number', expected: 4 },
            { id: 'factor_k', label: 'Skalierungsfaktor $k$ ($\\vec{v}_{DF} = k \\cdot \\vec{v}_{AB}$)', type: 'number', expected: 2 },
            { id: 'is_parallel', label: 'Sind die Richtungsvektoren kollinear (parallel)?', type: 'select', options: [
                { value: '', label: '-- Bitte wählen --' },
                { value: 'yes', label: 'Ja, die Richtungsvektoren sind kollinear' },
                { value: 'no', label: 'Nein, die Richtungsvektoren sind nicht kollinear' }
            ], expected: 'yes' }
        ],
        successExplanation: `
            <p><strong>Lösungsweg Level 1:</strong></p>
            <p>1. Richtungsvektor von Seil 2 (DF) berechnen:</p>
            <p>$$\\vec{v}_{DF} = \\overrightarrow{DF} = \\begin{pmatrix} 14 - 2 \\\\ 4 - 6 \\\\ 6 - 2 \\end{pmatrix} = \\begin{pmatrix} 12 \\\\ -2 \\\\ 4 \\end{pmatrix}$$</p>
            <p>2. Richtungsvektoren vergleichen:</p>
            <p>$$\\vec{v}_{DF} = k \\cdot \\vec{v}_{AB} \\implies \\begin{pmatrix} 12 \\\\ -2 \\\\ 4 \\end{pmatrix} = k \\cdot \\begin{pmatrix} 6 \\\\ -1 \\\\ 2 \\end{pmatrix}$$</p>
            <p>Koordinatenweise Auflösung nach $k$:</p>
            <ul>
              <li>$12 = 6k \\implies k = 2$</li>
              <li>$-2 = -1k \\implies k = 2$</li>
              <li>$4 = 2k \\implies k = 2$</li>
            </ul>
            <p class="math-success">Da $k=2$ für alle Koordinaten gilt, sind die Vektoren kollinear (parallel). Das Seil DF verläuft parallel zu AB.</p>
        `,
        helpCards: [
            {
                title: "Richtungsvektor aufstellen",
                content: "Der Richtungsvektor zwischen zwei Punkten $D(d_1|d_2|d_3)$ und $F(f_1|f_2|f_3)$ berechnet sich durch 'Spitze minus Anfang':\n$$\\overrightarrow{DF} = \\begin{pmatrix} f_1 - d_1 \\\\ f_2 - d_2 \\\\ f_3 - d_3 \\end{pmatrix}$$"
            },
            {
                title: "Kollinearität von Vektoren",
                content: "Zwei Vektoren $\\vec{u}$ und $\\vec{w}$ sind kollinear, wenn der eine ein Vielfaches des anderen ist:\n$$\\vec{w} = k \\cdot \\vec{u}$$\n\nDies prüft man koordinatenweise:\n$$w_x = k \\cdot u_x$$\n$$w_y = k \\cdot u_y$$\n$$w_z = k \\cdot u_z$$\n\nErgibt sich überall derselbe Faktor $k$, sind die Vektoren kollinear."
            }
        ]
    },
    {
        id: 2,
        title: "Level 2: Identisch oder parallel? (Die Punktprobe)",
        theme: "Identisch vs. Echt Parallel",
        email: {
            sender: "Dr. Stefan Sicherheit, TÜV Süd <pruefung@tuev-sued.de>",
            subject: "Sicherheitsprüfung der parallelen Trassenführungen",
            date: "17. Juni 2026",
            body: `Sehr geehrtes Planungsteam,
<br>
wir überprüfen gerade Ihre Entwürfe für die Seiltrassen. Sie haben ein Hauptseil zwischen Plattform $A(2|3|2)$ und Plattform $B(8|2|4)$ geplant.
<br>
In Ihren Plänen ist eine weitere Seillinie verzeichnet, die am Punkt $P(-4|4|0)$ beginnt und dem Richtungsverlauf $\\vec{v} = \\begin{pmatrix} 12 \\\\ -2 \\\\ 4 \\end{pmatrix}$ folgt.
<br>
Da die Richtungsvektoren in die gleiche Richtung weisen, verlaufen sie zwar mathematisch parallel. Wir müssen jedoch dringend ausschließen, dass die beiden Seile exakt auf der gleichen Trasse verlaufen (identisch sind). Das wäre ein schwerer Fehler, da wir dann zwei Seile am selben Ort montieren würden!
<br>
Bitte prüfen Sie das sofort. Falls sich die Trassen decken, teilen Sie uns mit, bei welchem Parameterwert $r$ unseres ersten Seils $AB$ der Startpunkt $P$ der zweiten Linie liegt.
<br>
Mit freundlichen Grüßen,<br>
Dr. Stefan Sicherheit`
        },
        taskDescription: "Überprüfe rechnerisch, ob das zweite Seil auf derselben Trasse liegt wie das erste Seil. Bestimme den zugehörigen Parameter und die genaue Lagebeziehung.",
        cameraTarget: { x: 2, y: 3, z: 2 },
        setup: {
            platforms: [
                { name: 'A', x: 2, y: 3, z: 2 },
                { name: 'B', x: 8, y: 2, z: 4 },
                { name: 'P', x: -4, y: 4, z: 0 }
            ],
            ropes: [
                { name: 'AB', start: 'A', end: 'B' }
            ],
            ghostRopes: [
                { start: 'P', end: 'B' }
            ]
        },
        target: {
            platforms: [],
            ropes: [
                { name: 'PB', start: 'P', end: 'B', color: 'danger' } // Red / overlapping danger
            ]
        },
        inputs: [
            { id: 'point_probe', label: 'Verlaufen die beiden Seillinien auf der exakt gleichen Trasse (Punktprobe erfolgreich)?', type: 'select', options: [
                { value: '', label: '-- Bitte wählen --' },
                { value: 'yes', label: 'Ja, sie verlaufen auf der gleichen Trasse' },
                { value: 'no', label: 'Nein, sie verlaufen getrennt' }
            ], expected: 'yes' },
            { id: 'param_r', label: 'Parameterwert $r$ (falls Punkt auf Gerade)', type: 'number', expected: -1 },
            { id: 'relationship', label: 'Lagebeziehung der Seillinien:', type: 'select', options: [
                { value: '', label: '-- Bitte wählen --' },
                { value: 'parallel', label: 'Echt parallel - sie verlaufen in Abstand nebeneinander' },
                { value: 'identical', label: 'Identisch - sie verlaufen auf derselben Linie' }
            ], expected: 'identical' }
        ],
        successExplanation: `
            <p><strong>Lösungsweg Level 2:</strong></p>
            <p>1. Richtungsvektoren sind kollinear ($\\vec{v}_h = 2 \\cdot \\vec{v}_g$).</p>
            <p>2. Punktprobe mit dem Stützvektor von $h$, also $P(-4|4|0)$, auf der Geraden $g_{AB}$:</p>
            <p>$$\\begin{pmatrix} -4 \\\\ 4 \\\\ 0 \\end{pmatrix} = \\begin{pmatrix} 2 \\\\ 3 \\\\ 2 \\end{pmatrix} + r \\cdot \\begin{pmatrix} 6 \\\\ -1 \\\\ 2 \\end{pmatrix}$$</p>
            <p>Koordinatenweise Auflösung nach $r$:</p>
            <ul>
              <li>$-4 = 2 + 6r \\implies 6r = -6 \\implies r = -1$</li>
              <li>$4 = 3 - r \\implies -r = 1 \\implies r = -1$</li>
              <li>$0 = 2 + 2r \\implies 2r = -2 \\implies r = -1$</li>
            </ul>
            <p class="math-success">Da $r = -1$ für alle drei Koordinatengleichungen einheitlich bestimmt wurde, ist die Punktprobe erfolgreich. Der Punkt $P$ liegt auf der Geraden $g_{AB}$.</p>
            <p class="math-warning">Da die Richtungsvektoren kollinear sind und die Punktprobe erfolgreich war, sind die Geraden <strong>identisch</strong>.</p>
        `,
        helpCards: [
            {
                title: "Die Punktprobe bei Geraden",
                content: "Um zu prüfen, ob ein Punkt $P(p_1|p_2|p_3)$ auf einer Geraden $g: \\vec{x} = \\vec{a} + r \\cdot \\vec{u}$ liegt, setzt man den Ortsvektor $\\vec{p}$ für $\\vec{x}$ ein:\n$$\\begin{pmatrix} p_1 \\\\ p_2 \\\\ p_3 \\end{pmatrix} = \\begin{pmatrix} a_1 \\\\ a_2 \\\\ a_3 \\end{pmatrix} + r \\cdot \\begin{pmatrix} u_1 \\\\ u_2 \\\\ u_3 \\end{pmatrix}$$\n\nDaraus entstehen drei Gleichungen. Berechne $r$ für jede Koordinate. Ist $r$ überall gleich, liegt der Punkt auf der Geraden."
            },
            {
                title: "Identisch vs. Echt Parallel",
                content: "Sind zwei Richtungsvektoren kollinear, gibt es zwei Fälle:\n1. **Identisch**: Die Geraden liegen aufeinander (Punktprobe erfolgreich).\n2. **Echt parallel**: Die Geraden verlaufen nebeneinander ohne Schnittpunkt (Punktprobe scheitert)."
            }
        ]
    },
    {
        id: 3,
        title: "Level 3: Konstruktion eines parallelen Seils",
        theme: "Zielgerichtete Planung",
        email: {
            sender: "Ralf Kletter, Geschäftsführung <geschaeftsfuehrung@kletterfun.de>",
            subject: "Planung eines parallelen Hilfsseils für Plattform E",
            date: "17. Juni 2026",
            body: `Hallo Planungsteam,
<br>
wir möchten ein neues Sicherheitsseil für die Kletterplattform $E(1|5|3)$ einrichten. Dieses Seil muss absolut parallel zu dem bestehenden Seil $AC$ (von Plattform $A(2|3|2)$ zu Plattform $C(5|7|3)$) verlaufen.
<br>
Das neue Seil soll an einem Baum G befestigt werden. Unser Vermesser hat festgelegt, dass die Plattform G an diesem Baum genau auf der Tiefe $x_G = 7$ liegen muss.
<br>
Wir wissen jedoch nicht, auf welcher Breite ($y_G$) und Höhe ($z_G$) wir die Plattform G montieren müssen, damit die Verbindung genau parallel verläuft. Zudem müssen wir rechnerisch nachweisen, dass das neue Seil nicht fälschlicherweise exakt auf der Trasse von $AC$ liegt (also nicht identisch ist).
<br>
Berechnen Sie bitte die Plattformkoordinaten und prüfen Sie den Trassenabstand!
<br>
Sportliche Grüße,<br>
Ralf Kletter`
        },
        taskDescription: "Berechne die Koordinaten für Plattform G, sodass der Richtungsvektor $\\vec{v}_{EG}$ kollinear zu $\\vec{v}_{AC}$ ist. Führe die Punktprobe durch, um sicherzustellen, dass die Seile nicht identisch sind.",
        cameraTarget: { x: 4, y: 8, z: 3 },
        setup: {
            platforms: [
                { name: 'A', x: 2, y: 3, z: 2 },
                { name: 'C', x: 5, y: 7, z: 3 },
                { name: 'E', x: 1, y: 5, z: 3 }
            ],
            ropes: [
                { name: 'AC', start: 'A', end: 'C' }
            ],
            platformsToShow: [
                { name: 'G', x: 7, y: 13, z: 5, ghost: true }
            ],
            ghostRopes: [
                { start: 'E', end: 'G' }
            ]
        },
        target: {
            platforms: [
                { name: 'G', x: 7, y: 13, z: 5 }
            ],
            ropes: [
                { name: 'EG', start: 'E', end: 'G', color: 'safe' }
            ]
        },
        inputs: [
            { id: 'factor_k', label: 'Skalierungsfaktor $k$ der Richtungsvektoren', type: 'number', expected: 2 },
            { id: 'y_g', label: 'y-Koordinate $y_G$ von Plattform G', type: 'number', expected: 13 },
            { id: 'z_g', label: 'z-Koordinate (Höhe) $z_G$ von Plattform G', type: 'number', expected: 5 },
            { id: 'point_probe_e', label: 'Liegt Plattform $E(1|5|3)$ auf der Seillinie $g_{AC}$?', type: 'select', options: [
                { value: '', label: '-- Bitte wählen --' },
                { value: 'yes', label: 'Ja, der Punkt liegt auf g_AC' },
                { value: 'no', label: 'Nein, der Punkt liegt nicht auf g_AC (Widerspruch)' }
            ], expected: 'no' },
            { id: 'relationship', label: 'Lagebeziehung der Seile $AC$ und $EG$:', type: 'select', options: [
                { value: '', label: '-- Bitte wählen --' },
                { value: 'parallel', label: 'Echt parallel' },
                { value: 'identical', label: 'Identisch' }
            ], expected: 'parallel' }
        ],
        successExplanation: `
            <p><strong>Lösungsweg Level 3:</strong></p>
            <p>1. Richtungsvektor von $AC$ bestimmen:</p>
            <p>$$\\vec{v}_{AC} = \\begin{pmatrix} 5-2 \\\\ 7-3 \\\\ 3-2 \\end{pmatrix} = \\begin{pmatrix} 3 \\\\ 4 \\\\ 1 \\end{pmatrix}$$</p>
            <p>2. Richtungsvektor für das parallele Seil $EG$ ansetzen mit $\\vec{v}_{EG} = k \\cdot \\vec{v}_{AC}$:</p>
            <p>$$\\begin{pmatrix} x_G - x_E \\\\ y_G - y_E \\\\ z_G - z_E \\end{pmatrix} = \\begin{pmatrix} 7 - 1 \\\\ y_G - 5 \\\\ z_G - 3 \\end{pmatrix} = k \\cdot \\begin{pmatrix} 3 \\\\ 4 \\\\ 1 \\end{pmatrix}$$</p>
            <p>3. Aus der $x$-Koordinate folgt: $6 = 3k \\implies k = 2$.</p>
            <p>4. Fehlende Koordinaten von $G$ berechnen:</p>
            <ul>
              <li>$y$-Koordinate: $y_G - 5 = 4 \\cdot 2 = 8 \\implies y_G = 13$</li>
              <li>$z$-Koordinate: $z_G - 3 = 1 \\cdot 2 = 2 \\implies z_G = 5$</li>
            </ul>
            <p>Plattform G hat somit die Koordinaten $G(7|13|5)$.</p>
            <p>5. Punktprobe für $E(1|5|3)$ auf $g_{AC}$:</p>
            <p>$$\\begin{pmatrix} 1 \\\\ 5 \\\\ 3 \\end{pmatrix} = \\begin{pmatrix} 2 \\\\ 3 \\\\ 2 \\end{pmatrix} + r \\cdot \\begin{pmatrix} 3 \\\\ 4 \\\\ 1 \\end{pmatrix}$$</p>
            <ul>
              <li>$1 = 2 + 3r \\implies r = -\\frac{1}{3}$</li>
              <li>$5 = 3 + 4r \\implies r = \\frac{1}{2}$</li>
              <li>Widerspruch! Die Punktprobe scheitert.</li>
            </ul>
            <p class="math-success">Da die Richtungsvektoren kollinear sind, die Punktprobe aber scheitert, verlaufen die Seile $AC$ und $EG$ <strong>echt parallel</strong> nebeneinander.</p>
        `,
        helpCards: [
            {
                title: "Vektoren strecken (Skalieren)",
                content: "Wenn ein Vektor $\\vec{v}$ das $k$-fache eines Vektors $\\vec{u}$ sein soll, gilt:\n$$\\vec{v} = k \\cdot \\vec{u}$$\n\nUm die Koordinaten der neuen Plattform $G$ zu bestimmen, setzt man den Verbindungsvektor an:\n$$\\overrightarrow{EG} = \\begin{pmatrix} x_G - x_E \\\\ y_G - y_E \\\\ z_G - z_E \\end{pmatrix} = k \\cdot \\vec{v}_{AC}$$"
            }
        ]
    },
    {
        id: 4,
        title: "Level 4: Die große Abschlussprüfung (Übungsphase)",
        theme: "Übungsphase & Festigung",
        email: {
            sender: "Felix Statik, Sicherheitsingenieur <statik@kletterfun.de>",
            subject: "Abschlussprüfung der Seilnetz-Struktur",
            date: "17. Juni 2026",
            body: `Hallo zusammen,
<br>
wir müssen vor der endgültigen Freigabe des Kletterparks die Trassenpläne einreichen. Felix hat drei Seillinien in die Planung eingetragen:
$$g_1: \\vec{x} = \\begin{pmatrix} 2 \\\\ 1 \\\\ 4 \\end{pmatrix} + r \\cdot \\begin{pmatrix} 2 \\\\ -1 \\\\ 3 \\end{pmatrix}$$
$$g_2: \\vec{x} = \\begin{pmatrix} 6 \\\\ -1 \\\\ 10 \\end{pmatrix} + s \\cdot \\begin{pmatrix} -4 \\\\ 2 \\\\ -6 \\end{pmatrix}$$
$$g_3: \\vec{x} = \\begin{pmatrix} 4 \\\\ 1 \\\\ 7 \\end{pmatrix} + t \\cdot \\begin{pmatrix} 6 \\\\ -3 \\\\ 9 \\end{pmatrix}$$
<br>
Für den Bauantrag müssen wir angeben, welche dieser Trassen echt parallel nebeneinander verlaufen und welche fälschlicherweise exakt identisch sind (also aufeinander liegen).
<br>
Bitte überprüfen Sie die Lagebeziehungen zwischen den Linien $g_1$/$g_2$ sowie $g_1$/$g_3$ und tragen Sie Ihre Ergebnisse ein.
<br>
Beste Grüße,<br>
Felix Statik, Sicherheitsingenieur`
        },
        taskDescription: "Untersuche die Lagebeziehungen der drei Seillinien ($g_1, g_2, g_3$). Ermittle für die Paare, ob sie identisch oder echt parallel verlaufen.",
        cameraTarget: { x: 5, y: 0, z: 8 },
        setup: {
            platforms: [
                { name: 'P1', x: 2, y: 1, z: 4 },
                { name: 'P2', x: 4, y: 0, z: 7 }
            ],
            ropes: [
                { name: 'P1P2', start: 'P1', end: 'P2' }
            ],
            platformsToShow: [
                { name: 'P3', x: 6, y: -1, z: 10, ghost: true },
                { name: 'P5', x: 4, y: 1, z: 7, ghost: true },
                { name: 'P6', x: 10, y: -2, z: 16, ghost: true }
            ],
            ghostRopes: [
                { start: 'P3', end: 'P1' },
                { start: 'P5', end: 'P6' }
            ]
        },
        target: {
            platforms: [
                { name: 'P3', x: 6, y: -1, z: 10 },
                { name: 'P5', x: 4, y: 1, z: 7 },
                { name: 'P6', x: 10, y: -2, z: 16 }
            ],
            ropes: [
                { name: 'P3P1', start: 'P3', end: 'P1', color: 'danger' }, // Red (overlap)
                { name: 'P5P6', start: 'P5', end: 'P6', color: 'safe' }    // Green (parallel)
            ]
        },
        inputs: [
            { id: 'g1g2_probe', label: '($g_1, g_2$): Punktprobe erfolgreich?', type: 'select', options: [
                { value: '', label: '-- Bitte wählen --' },
                { value: 'yes', label: 'Ja, der Punkt P liegt auf g_1' },
                { value: 'no', label: 'Nein, der Punkt P liegt nicht auf g_1' }
            ], expected: 'yes' },
            { id: 'g1g2_r', label: '($g_1, g_2$): Parameterwert $r$', type: 'number', expected: 2 },
            { id: 'g1g2_rel', label: '($g_1, g_2$): Lagebeziehung:', type: 'select', options: [
                { value: '', label: '-- Bitte wählen --' },
                { value: 'parallel', label: 'Echt parallel' },
                { value: 'identical', label: 'Identisch' }
            ], expected: 'identical' },
            { id: 'g1g3_probe', label: '($g_1, g_3$): Punktprobe erfolgreich?', type: 'select', options: [
                { value: '', label: '-- Bitte wählen --' },
                { value: 'yes', label: 'Ja, der Punkt Q liegt auf g_1' },
                { value: 'no', label: 'Nein, der Punkt Q liegt nicht auf g_1' }
            ], expected: 'no' },
            { id: 'g1g3_rel', label: '($g_1, g_3$): Lagebeziehung:', type: 'select', options: [
                { value: '', label: '-- Bitte wählen --' },
                { value: 'parallel', label: 'Echt parallel' },
                { value: 'identical', label: 'Identisch' }
            ], expected: 'parallel' }
        ],
        successExplanation: `
            <p><strong>Lösungsweg Level 4:</strong></p>
            <p><strong>Vergleich $g_1$ und $g_2$:</strong></p>
            <p>1. Richtungsvektoren vergleichen:</p>
            <p>$$\\begin{pmatrix} -4 \\\\ 2 \\\\ -6 \\end{pmatrix} = -2 \\cdot \\begin{pmatrix} 2 \\\\ -1 \\\\ 3 \\end{pmatrix} \\implies \\text{kollinear}$$</p>
            <p>2. Punktprobe mit $P(6|-1|10)$ auf $g_1$:</p>
            <p>$$\\begin{pmatrix} 6 \\\\ -1 \\\\ 10 \\end{pmatrix} = \\begin{pmatrix} 2 \\\\ 1 \\\\ 4 \\end{pmatrix} + r \\cdot \\begin{pmatrix} 2 \\\\ -1 \\\\ 3 \\end{pmatrix}$$</p>
            <ul>
              <li>$6 = 2 + 2r \\implies r = 2$</li>
              <li>$-1 = 1 - r \\implies r = 2$</li>
              <li>$10 = 4 + 3r \\implies r = 2$</li>
            </ul>
            <p class="math-success">Einheitliches $r=2$. Die Punktprobe ist erfolgreich $\implies$ Geraden sind <strong>identisch</strong>.</p>
            <br>
            <p><strong>Vergleich $g_1$ und $g_3$:</strong></p>
            <p>1. Richtungsvektoren vergleichen:</p>
            <p>$$\\begin{pmatrix} 6 \\\\ -3 \\\\ 9 \\end{pmatrix} = 3 \\cdot \\begin{pmatrix} 2 \\\\ -1 \\\\ 3 \\end{pmatrix} \\implies \\text{kollinear}$$</p>
            <p>2. Punktprobe mit $Q(4|1|7)$ auf $g_1$:</p>
            <p>$$\\begin{pmatrix} 4 \\\\ 1 \\\\ 7 \\end{pmatrix} = \\begin{pmatrix} 2 \\\\ 1 \\\\ 4 \\end{pmatrix} + r \\cdot \\begin{pmatrix} 2 \\\\ -1 \\\\ 3 \\end{pmatrix}$$</p>
            <ul>
              <li>$4 = 2 + 2r \\implies r = 1$</li>
              <li>$1 = 1 - r \\implies r = 0$ (Widerspruch!)</li>
            </ul>
            <p class="math-warning">Widerspruch! Die Punktprobe scheitert $\implies$ Geraden sind <strong>echt parallel</strong>.</p>
        `,
        helpCards: [
            {
                title: "Zusammenfassung: Parallelitätsuntersuchung",
                content: "Gegeben sind $g: \\vec{x} = \\vec{a} + r \\cdot \\vec{u}$ und $h: \\vec{x} = \\vec{b} + s \\cdot \\vec{w}$.\n\n1. **Kollinearität prüfen**: Gilt $\\vec{u} = k \\cdot \\vec{w}$?\n• Nein: Geraden sind schneidend oder windschief.\n• Ja: Geraden sind parallel (weiter mit Schritt 2).\n\n2. **Punktprobe**: Liegt der Stützpunkt $B$ auf $g$?\n• Ja: Die Geraden sind **identisch**.\n• Nein: Die Geraden sind **echt parallel**."
            }
        ]
    }
];

// Export
window.KLETTERPARK_LEVELS = KLETTERPARK_LEVELS;
