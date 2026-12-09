import { Component } from '@angular/core';

@Component({
  selector: 'app-a-propos',
  template: `
    <h1>À propos</h1>
    <p>
      Ce site rassemble les concours d'entrée en 1re année de l'enseignement supérieur camerounais
      accessibles après le baccalauréat ou le GCE A Level. Chaque fiche cite ses sources et la date
      de sa dernière vérification.
    </p>
    <h2>D'où viennent les informations ?</h2>
    <p>
      Des décisions et communiqués du Ministère de l'Enseignement Supérieur (MINESUP), publiés sur
      <a
        href="https://www.minesup.gov.cm/index.php/category/concours/"
        target="_blank"
        rel="noopener"
        >minesup.gov.cm</a
      >, et des sites officiels des établissements. Quand une information vient d'un site non
      officiel, la fiche l'indique.
    </p>
    <p>
      <strong>Seul le texte officiel fait foi.</strong> Vérifie toujours le communiqué avant de
      payer des frais ou de déposer un dossier.
    </p>
    <h2 id="signaler">Signaler une erreur</h2>
    <p>
      Une date a changé, un concours manque ? Ouvre un ticket sur
      <a
        href="https://github.com/SteveMassDev/concours-cameroun/issues"
        target="_blank"
        rel="noopener"
        >le dépôt du projet</a
      >
      en indiquant le lien vers le texte officiel.
    </p>
  `,
})
export class APropos {}
