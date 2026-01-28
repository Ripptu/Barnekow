import React from 'react';

const AGB: React.FC = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto px-6 bg-white p-12 rounded-3xl shadow-sm border border-slate-100">
        <span className="inline-block text-primary font-bold tracking-wide uppercase text-sm mb-4 bg-blue-50 px-4 py-2 rounded-full">
          AGB
        </span>
        <h1 className="text-4xl md:text-5xl font-black text-secondary mb-12">Allgemeine Geschäftsbedingungen</h1>
        
        <div className="space-y-10 text-slate-600 leading-relaxed">
          
          <div className="bg-blue-50 p-4 rounded-xl text-sm border-l-4 border-primary">
             <strong>Barnekow Recycling GmbH</strong><br/>
             Geschäftsführer: Wolfgang Bötel<br/>
             Amtsgericht Walsrode - HRB 202120
          </div>

          <section>
            <h2 className="text-xl font-bold text-secondary mb-4">§ 1 Geltungsbereich</h2>
            <p>
              (1) Diese Allgemeinen Geschäftsbedingungen (AGB) gelten für alle Verträge über die Lieferung von Containern, die Entsorgung von Abfällen sowie die Lieferung von Baustoffen zwischen der Barnekow Recycling GmbH (im Folgenden "Auftragnehmer") und ihren Kunden (im Folgenden "Auftraggeber").
            </p>
            <p className="mt-2">
              (2) Abweichende Bedingungen des Auftraggebers werden nicht anerkannt, es sei denn, der Auftragnehmer stimmt ihrer Geltung ausdrücklich schriftlich zu.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-secondary mb-4">§ 2 Vertragsschluss</h2>
            <p>
              Die Angebote des Auftragnehmers sind freibleibend. Ein Vertrag kommt erst durch die schriftliche Auftragsbestätigung des Auftragnehmers oder durch die Ausführung der Leistung zustande.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-secondary mb-4">§ 3 Gestellung von Containern</h2>
            <p>
              (1) Der Auftragnehmer stellt dem Auftraggeber Container zur Aufnahme von Abfällen bereit. Der Standort muss für das Lieferfahrzeug geeignet und befahrbar sein.
            </p>
            <p className="mt-2">
              (2) Für Schäden am Untergrund oder der Zufahrt, die durch das Gewicht des Fahrzeugs oder des Containers entstehen, haftet der Auftragnehmer nur bei Vorsatz oder grober Fahrlässigkeit.
            </p>
            <p className="mt-2">
              (3) Der Auftraggeber hat dafür zu sorgen, dass die behördlichen Genehmigungen für die Aufstellung auf öffentlichen Flächen (Sondernutzungserlaubnis) vorliegen.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-secondary mb-4">§ 4 Befüllung der Container</h2>
            <p>
              (1) Die Container dürfen nur bis zur Oberkante befüllt werden.
            </p>
            <p className="mt-2">
              (2) In die Container dürfen nur die vertraglich vereinbarten Abfallarten eingefüllt werden. Gefährliche Abfälle (Sonderabfälle) bedürfen einer gesonderten Vereinbarung.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-secondary mb-4">§ 5 Lieferung von Baustoffen</h2>
            <p>
              (1) Die Lieferung von Baustoffen (Kies, Sand, Splitt etc.) erfolgt an die vom Auftraggeber angegebene Lieferadresse.
            </p>
            <p className="mt-2">
              (2) Die Abladung erfolgt an der Bordsteinkante, soweit das Fahrzeug das Grundstück nicht gefahrlos befahren kann.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-secondary mb-4">§ 6 Zahlungsbedingungen</h2>
            <p>
              Rechnungen sind sofort nach Erhalt ohne Abzug fällig, sofern nichts anderes vereinbart wurde.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-secondary mb-4">§ 7 Gerichtsstand</h2>
            <p>
              Gerichtsstand für alle Streitigkeiten aus diesem Vertrag ist das Amtsgericht Walsrode, sofern der Auftraggeber Kaufmann, juristische Person des öffentlichen Rechts oder öffentlich-rechtliches Sondervermögen ist.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
};

export default AGB;