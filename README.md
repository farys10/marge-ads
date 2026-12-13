# Marge Ads

Quel budget publicitaire peut-on dépenser par commande tout en gardant une marge cible ? Ce simulateur en français fonctionne hors ligne, sans compte ni dépendance.

## Utilisation

Téléchargez et décompressez le projet. Ouvrez `index.html` dans un navigateur avec JavaScript activé. Remplacez les valeurs fictives par vos hypothèses. Les modifications restent dans la page et disparaissent à sa fermeture.

## Exemple reproductible

Pour une commande de 60 € TTC avec 20 % de TVA, le montant HT est de 50 €. Avec un produit à 15 €, une livraison à 4 €, 1 € d’autres frais et 2 % de commission sur le TTC, il reste 28,80 € avant publicité.

Une marge cible de 25 % du HT représente 12,50 €. Le coût publicitaire maximum par acquisition (CPA) est donc de **16,30 €**. Il faut viser au moins **3,69 € de ventes TTC par euro de publicité** (ROAS). Si 2 % des clics génèrent une vente, le coût par clic maximal, arrondi à la baisse, est de **0,32 €**.

## Hypothèses et limites

- Une commande moyenne, un seul taux de TVA et des montants en euros. Les taux de l’exemple sont fictifs.
- Les coûts correspondent aux montants à la charge du vendeur, nets de toute TVA récupérable.
- La marge est calculée avant les charges et impôts absents de la saisie. Intégrez les coûts moyens de retours, de préparation et de paiement pour une estimation plus complète.
- Le ROAS utilise le plafond par vente arrondi au centime inférieur. Le coût par clic utilise le plafond avant arrondi. Le résultat suppose un taux de conversion stable.
- Estimations en virgule flottante destinées à la simulation. Les arrondis peuvent entraîner des écarts de quelques centimes.

## Tests et contributions

Avec Node.js 20 ou plus récent, lancez `node --test calcul.test.cjs`. Le test charge la fonction de calcul de la page, sans installation de paquets.

Pour signaler une erreur, indiquez des données fictives, le résultat obtenu et le calcul attendu. Pour proposer une modification du calcul, ajoutez un cas de test. Vérifiez également l’affichage sur mobile.

## Licence

MIT. Voir le fichier LICENSE.
