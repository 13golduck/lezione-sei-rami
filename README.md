# Sei rami

Apri index.html con un doppio clic. Ognuno lavora sul proprio ramo e sul proprio file.

| Ramo | File | Compito |
|---|---|---|
| ramo-1-saluto | moduli/1-saluto.js | Scrivi un nome e ricevi un saluto. |
| ramo-2-dado | moduli/2-dado.js | Restituisci un numero a caso da 1 a 6. |
| ramo-3-parole | moduli/3-parole.js | Conta le parole della frase scritta. |
| ramo-4-indovina | moduli/4-indovina.js | Scegli un numero segreto e rispondi: più alto, più basso o indovinato. |
| ramo-5-gradi | moduli/5-gradi.js | Converti da Celsius a Fahrenheit (C x 9 / 5 + 32). |
| ramo-6-morra | moduli/6-morra.js | L'utente scrive sasso, carta o forbici; il computer sceglie a caso e dici chi vince. |
| ramo-7-riserva | moduli/7-riserva.js | Di' se la parola scritta si legge uguale al contrario. |

## Passi

1. `gh repo clone 13golduck/lezione-sei-rami` e `cd lezione-sei-rami`
2. `git switch ramo-1-saluto` (il tuo ramo)
3. Completa il tuo file e aggiungi il tuo nome in squadra.js
4. `git commit -am "Completa il mio modulo"`
5. `git push`
6. `gh pr create --fill`

## Se la pull request ha un conflitto

1. `git pull --no-rebase --no-edit origin main`
2. In squadra.js tieni tutti i nomi e cancella i segni del conflitto
3. `git commit -am "Risolve il conflitto"` e `git push`
