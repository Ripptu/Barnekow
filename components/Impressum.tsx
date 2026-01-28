import React from 'react';

const Impressum: React.FC = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto px-6 bg-white p-12 rounded-3xl shadow-sm border border-slate-100">
        <span className="inline-block text-primary font-bold tracking-wide uppercase text-sm mb-4 bg-blue-50 px-4 py-2 rounded-full">
          Rechtliches
        </span>
        <h1 className="text-4xl md:text-5xl font-black text-secondary mb-12">Impressum</h1>
        
        <div className="space-y-12 text-slate-600 leading-relaxed">
          
          <section className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-xl font-bold text-secondary mb-4">Angaben gemäß § 5 TMG</h2>
              <p>
                <strong>Barnekow Recycling GmbH</strong><br />
                Verdener Landstr. 41<br />
                31623 Drakenburg
              </p>
            </div>
            
            <div>
              <h2 className="text-xl font-bold text-secondary mb-4">Vertreten durch</h2>
              <p>
                Geschäftsführer: Wolfgang Bötel
              </p>
            </div>
          </section>

          <section className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-xl font-bold text-secondary mb-4">Kontakt</h2>
              <p>
                Telefon: 05024 / 880 715<br />
                Telefax: 05024 / 880 721<br />
                E-Mail: info@barnekow-recycling.de
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-secondary mb-4">Registereintrag</h2>
              <p>
                Eintragung im Handelsregister.<br />
                Registergericht: Amtsgericht Walsrode<br />
                Registernummer: HRB 202120
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-secondary mb-4">Umsatzsteuer-ID</h2>
            <p>
              Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br />
              <strong>DE201829558</strong>
            </p>
          </section>

          <hr className="border-slate-100 my-8" />

          <section>
            <h2 className="text-2xl font-bold text-secondary mb-6">Haftungsausschluss (Disclaimer)</h2>

            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-bold text-secondary mb-2">Inhalt des Onlineangebotes</h3>
                <p>
                  Der Autor übernimmt keinerlei Gewähr für die Aktualität, Richtigkeit und Vollständigkeit der bereitgestellten Informationen auf unserer Website. Haftungsansprüche gegen den Autor, welche sich auf Schäden materieller oder ideeller Art beziehen, die durch die Nutzung oder Nichtnutzung der dargebotenen Informationen bzw. durch die Nutzung fehlerhafter und unvollständiger Informationen verursacht wurden, sind grundsätzlich ausgeschlossen, sofern seitens des Autors kein nachweislich vorsätzliches oder grob fahrlässiges Verschulden vorliegt.
                  Alle Angebote sind freibleibend und unverbindlich. Der Autor behält es sich ausdrücklich vor, Teile der Seiten oder das gesamte Angebot ohne gesonderte Ankündigung zu verändern, zu ergänzen, zu löschen oder die Veröffentlichung zeitweise oder endgültig einzustellen.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-secondary mb-2">Verweise und Links</h3>
                <p>
                  Bei direkten oder indirekten Verweisen auf fremde Webseiten ("Hyperlinks"), die außerhalb des Verantwortungsbereiches des Autors liegen, würde eine Haftungsverpflichtung ausschließlich in dem Fall in Kraft treten, in dem der Autor von den Inhalten Kenntnis hat und es ihm technisch möglich und zumutbar wäre, die Nutzung im Falle rechtswidriger Inhalte zu verhindern.
                  Der Autor erklärt hiermit ausdrücklich, dass zum Zeitpunkt der Linksetzung keine illegalen Inhalte auf den zu verlinkenden Seiten erkennbar waren. Auf die aktuelle und zukünftige Gestaltung, die Inhalte oder die Urheberschaft der verlinkten/verknüpften Seiten hat der Autor keinerlei Einfluss. Deshalb distanziert er sich hiermit ausdrücklich von allen Inhalten aller verlinkten /verknüpften Seiten, die nach der Linksetzung verändert wurden. Diese Feststellung gilt für alle innerhalb des eigenen Internetangebotes gesetzten Links und Verweise sowie für Fremdeinträge in vom Autor eingerichteten Gästebüchern, Diskussionsforen, Linkverzeichnissen, Mailinglisten und in allen anderen Formen von Datenbanken, auf deren Inhalt externe Schreibzugriffe möglich sind. Für illegale, fehlerhafte oder unvollständige Inhalte und insbesondere für Schäden, die aus der Nutzung oder Nichtnutzung solcherart dargebotener Informationen entstehen, haftet allein der Anbieter der Seite, auf welche verwiesen wurde, nicht derjenige, der über Links auf die jeweilige Veröffentlichung lediglich verweist.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-secondary mb-2">Urheber- und Kennzeichenrecht</h3>
                <p>
                  Der Autor ist bestrebt, in allen Publikationen die Urheberrechte der verwendeten Bilder, Grafiken, Tondokumente, Videosequenzen und Texte zu beachten, von ihm selbst erstellte Bilder, Grafiken, Tondokumente, Videosequenzen und Texte zu nutzen oder auf lizenzfreie Grafiken, Tondokumente, Videosequenzen und Texte zurückzugreifen.
                  Alle innerhalb des Internetangebotes genannten und ggf. durch Dritte geschützten Marken- und Warenzeichen unterliegen uneingeschränkt den Bestimmungen des jeweils gültigen Kennzeichenrechts und den Besitzrechten der jeweiligen eingetragenen Eigentümer. Allein aufgrund der bloßen Nennung ist nicht der Schluss zu ziehen, dass Markenzeichen nicht durch Rechte Dritter geschützt sind!
                  Das Copyright für veröffentlichte, vom Autor selbst erstellte Objekte bleibt allein beim Autor der Seiten. Eine Vervielfältigung oder Verwendung solcher Grafiken, Tondokumente, Videosequenzen und Texte in anderen elektronischen oder gedruckten Publikationen ist ohne ausdrückliche Zustimmung des Autors nicht gestattet.
                </p>
              </div>
            </div>
          </section>

           <section>
            <h2 className="text-xl font-bold text-secondary mb-4">Quellenangaben</h2>
            <p className="text-sm text-slate-500">
              Haftungsausschluss von Haftungsausschluss.org, DSGVO und datenschutzgesetz.de
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Impressum;