# Rilievo cinematico ascensori

Web app per stimare velocità, accelerazione verticale e spazio percorso da un ascensore usando l’accelerometro dello smartphone. Dopo il primo caricamento da GitHub Pages puoi usarla in modalità aereo, senza installare un APK.

> **Prima di entrare in cabina**, verifica sia la riapertura offline sia la lettura dei sensori. La scritta **✓ Pronta offline** conferma che il browser ha salvato l’app. Per verificare l’accelerometro usa **Abilita e prova sensori**.

## Primo utilizzo su Android

1. Con la rete attiva, apri in Chrome il link HTTPS pubblicato da GitHub Pages. Evita l’anteprima di GitHub e il file HTML nella cartella Download.
2. Attendi **✓ Pronta offline** e salva il link nei preferiti. Puoi anche aggiungerlo alla schermata Home.
3. Tocca **Abilita e prova sensori**. Se Chrome chiede il permesso, concedilo. Attendi il messaggio **Accelerometro attivo**. Il giroscopio è facoltativo.
4. Chiudi la scheda, attiva la modalità aereo e riapri il preferito nello stesso browser. Ripeti la prova dei sensori.

## Come eseguire un rilievo

1. Compila, se utili, **Impianto / Matricola**, **Corsa** e **Note tecniche**.
2. A cabina ferma, appoggia il telefono in piano sul pavimento, con lo schermo rivolto verso l’alto e lontano dalla soglia.
3. A porte chiuse, premi **START**. Attendi la fine della taratura di 1,5 secondi e il messaggio **Acquisizione in corso** prima di comandare la corsa.
4. Tieni lo schermo acceso e l’app in primo piano. Evita di muovere il telefono durante la misura.
5. Dopo l’arresto della cabina, attendi almeno **2 secondi** prima di premere **STOP**.
6. Controlla l’esito e il grafico. Esporta i risultati prima di iniziare un’altra corsa. Per confrontare le misure, ripeti almeno tre corse per direzione.

## Risultati ed esportazione

| Indicatore | Come leggerlo |
|---|---|
| Velocità di picco | Valore massimo della velocità in valore assoluto |
| Media totale | Spazio diviso per la durata del rilievo, soste comprese e taratura esclusa |
| Media del tratto in moto | Esclude le soste iniziale e finale, include eventuali fermate intermedie |
| Velocità di regime | Media dei campioni con velocità assoluta pari almeno al 90% del picco |

Per conservare il report scegli **DOCX**, **TXT** oppure **Esporta Report PDF** e seleziona il salvataggio in PDF nella finestra di stampa. Per analizzare i campioni usa **Dati CSV**. Per salvare il solo grafico scegli **Grafico PNG**.

**I rilievi restano in memoria durante la sessione.** L’app li elabora sul dispositivo e non li invia a GitHub. La copia offline conserva il programma, non le misure. Esporta i dati prima di premere **RESET**, avviare un nuovo rilievo, ricaricare o chiudere la pagina.

## Risoluzione dei problemi

| Problema | Cosa fare |
|---|---|
| Compare `content:` o `file:` | Apri in Chrome l’indirizzo HTTPS di GitHub Pages. Il browser può bloccare i sensori per i file locali anche se indica «Contesto sicuro». |
| Permesso negato su HTTPS | In Chrome controlla **Impostazioni → Impostazioni sito → Sensori di movimento** e le autorizzazioni del singolo sito. Ricarica e ripeti la prova. |
| L’app non si apre in modalità aereo | Riconnettiti, riapri lo stesso link e attendi **✓ Pronta offline**. La cancellazione dei dati del sito o la liberazione di spazio può rimuovere la copia locale. |
| Acquisizione interrotta | Ripeti la corsa lasciando la pagina visibile e lo schermo acceso. |

## Pubblicazione su GitHub Pages

1. Carica nella radice del repository i file `index.html`, `sw.js`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png` e `README.md`.
2. In **Settings → Pages**, scegli **Deploy from a branch**, il ramo `main` e la cartella `/ (root)`. Premi **Save**.
3. Al termine della pubblicazione, apri **Visit site** e usa quell’indirizzo sul telefono.

Per gli aggiornamenti, mantieni allineati `APP_VERSION` in `index.html` e `version` in `sw.js`. Aggiorna anche la data e il registro delle modifiche. Dopo la pubblicazione, apri il sito online, chiudi tutte le schede dell’app e riaprilo. Controlla la versione e ripeti la prova offline.

## Limiti delle misure

La velocità è stimata integrando l’accelerazione. Vibrazioni, inclinazioni ed errori del sensore possono accumularsi durante la corsa. Sulle tratte brevi, la velocità di regime può avvicinarsi al picco anche senza una fase a velocità costante. Confronta le stime con un riferimento noto, come il dislivello tra i piani.

Lo smartphone non è uno strumento tarato. I risultati sono indicativi e non sostituiscono misure strumentali certificate o verifiche di legge.
