# Equilibrio - diario personale

## Pubblicazione semplice

1. Carica questa cartella in un repository GitHub privato con GitHub Desktop.
2. In Netlify importa il repository GitHub. Il file `netlify.toml` configura già build, cartella pubblicata e funzioni.
3. Nel progetto Netlify apri Identity e premi **Enable Identity**. Scegli registrazione aperta oppure inviti.
4. Apri il dominio Netlify e crea gli account delle persone che useranno l'app.

La guida con passaggi senza codice è disponibile in `guida.html` e nel sito pubblicato.

## Come sono salvati i dati

L'app conserva una copia locale e sincronizza il diario con `/.netlify/functions/diary` quando l'utente è autenticato. La funzione controlla l'identità Netlify lato server e usa solo il suo ID, mai un ID passato dal browser, per leggere/scrivere un record in Netlify Blobs. Il namespace usa la regione `eu-central-1`. Ogni account ottiene una chiave dati diversa. I dati dell'app non vengono inseriti nel repository GitHub.

Netlify Identity deve essere attivo sul sito affinché il login funzioni. Netlify Blobs è gestito dalle funzioni senza chiavi da copiare o database esterni.

## Costi e aggiornamenti

La configurazione è progettata per i piani gratuiti di GitHub e Netlify. Il piano gratuito Netlify ha un limite mensile di crediti; se il limite si esaurisce, il progetto viene sospeso fino al rinnovo. Tieni d'occhio la pagina Usage del progetto. GitHub privato mantiene privato il codice, non i dati dell'app che restano nell'archivio Netlify.

Netlify è collegato a GitHub: ogni push avvia un deploy automatico. Non modificare mai a mano il diario in un commit: il diario è conservato separatamente nello store Netlify Blobs.

## Note salute e privacy

La scheda profilo parte vuota. L'obiettivo kcal è un promemoria scelto dall'utente e non una prescrizione. Il timer include solo schemi giornalieri fino a 16 ore e non avvia digiuni di più giorni. I promemoria acqua funzionano finché la pagina resta aperta. La ricerca web usa Open Food Facts.
