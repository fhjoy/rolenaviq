import { useEffect, type ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";

import { Brand } from "@/components/brand/Brand";
import { LegalLinks } from "@/components/common/LegalLinks";

function LegalShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  useEffect(() => {
    document.title = `${title} | RoleNaviq`;
  }, [title]);

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Brand to="/" />
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to RoleNaviq
          </Link>
        </header>

        <article className="rounded-3xl border bg-card p-5 shadow-sm sm:p-8 lg:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            RoleNaviq · Legal information
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            {title}
          </h1>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            {subtitle}
          </p>
          <div className="mt-8">{children}</div>
          <div className="mt-10 border-t pt-6">
            <LegalLinks />
          </div>
        </article>

        <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-5 text-muted-foreground">
          Diese Hinweise beschreiben die derzeitige RoleNaviq-Implementierung.
          Änderungen an Funktionen, Hosting oder Datenverarbeitung können eine
          Aktualisierung erforderlich machen.
        </p>
      </div>
    </main>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t pt-6 [&+section]:mt-7">
      <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
      <div className="mt-3 space-y-3 text-sm leading-7 text-muted-foreground">
        {children}
      </div>
    </section>
  );
}

function EnglishVersion({ children }: { children: ReactNode }) {
  return (
    <details className="mt-8 rounded-2xl border bg-background p-4 sm:p-5">
      <summary className="cursor-pointer text-sm font-semibold text-foreground">
        English version
      </summary>
      <div className="mt-5 space-y-7 text-sm leading-7 text-muted-foreground">
        {children}
      </div>
    </details>
  );
}

export function ImpressumPage() {
  return (
    <LegalShell
      title="Impressum"
      subtitle="Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG)."
    >
      <Section title="Diensteanbieter">
        <p>
          Md Faisal Hossain
          <br />
          <strong className="text-foreground">Okenstr. 70</strong>
          <br />
          <strong className="text-foreground">77652 Offenburg</strong>
          <br />
          Deutschland
        </p>
      </Section>
      <Section title="Kontakt">
        <p>
          Telefon:{" "}
          <a className="underline underline-offset-4" href="tel:+491743700638">
            +49 174 3700638
          </a>
          <br />
          E-Mail:{" "}
          <a
            className="underline underline-offset-4"
            href="mailto:faisalh.iu@gmail.com"
          >
            faisalh.iu@gmail.com
          </a>
        </p>
      </Section>
      <EnglishVersion>
        <section>
          <h2 className="font-semibold text-foreground">Service provider</h2>
          <p>
            Md Faisal Hossain
            <br />
            <strong className="text-foreground">Okenstr. 70</strong>
            <br />
            <strong className="text-foreground">77652 Offenburg</strong>
            <br />
            Germany
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-foreground">Contact</h2>
          <p>
            Phone:{" "}
            <a
              className="underline underline-offset-4"
              href="tel:+491743700638"
            >
              +49 174 3700638
            </a>
            <br />
            Email:{" "}
            <a
              className="underline underline-offset-4"
              href="mailto:faisalh.iu@gmail.com"
            >
              faisalh.iu@gmail.com
            </a>
          </p>
        </section>
      </EnglishVersion>
    </LegalShell>
  );
}

export function DatenschutzPage() {
  return (
    <LegalShell
      title="Datenschutzerklärung"
      subtitle="Informationen zur Verarbeitung personenbezogener Daten bei der Nutzung von RoleNaviq. Stand: 1. Januar 2027."
    >
      <Section title="1. Verantwortlicher">
        <p>
          Verantwortlich für die Verarbeitung personenbezogener Daten im
          Zusammenhang mit RoleNaviq ist:
        </p>
        <p>
          Md Faisal Hossain
          <br />
          Anschrift wie im{" "}
          <Link className="underline underline-offset-4" to="/impressum">
            Impressum
          </Link>
          <br />
          E-Mail:{" "}
          <a
            className="underline underline-offset-4"
            href="mailto:faisalh.iu@gmail.com"
          >
            faisalh.iu@gmail.com
          </a>
        </p>
      </Section>

      <Section title="2. Hosting und technische Zugriffsdaten">
        <p>
          Die React-Webanwendung und die Angular-Anwendung „Interview Prep“
          werden über Vercel bereitgestellt. Die Express-API wird bei Render
          betrieben. Konto- und Anwendungsdaten werden in MongoDB Atlas
          gespeichert. Anfragen an die API werden von der Hauptanwendung über
          Vercel an den API-Dienst weitergeleitet.
        </p>
        <p>
          Beim Aufruf der Website und bei API-Anfragen können die beteiligten
          Infrastruktur-Anbieter technisch erforderliche Daten verarbeiten,
          insbesondere IP-Adresse, Datum und Uhrzeit, angeforderte URL, Browser-
          und Geräteinformationen, Request-Metadaten sowie Fehler- und
          Sicherheitsinformationen. Die API verwendet zudem eine IP-basierte
          Begrenzung von Anfragen, um Missbrauch zu verhindern.
        </p>
        <p>
          Diese Verarbeitung dient der Bereitstellung, Stabilität und
          Absicherung des Dienstes. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b
          DSGVO, soweit die Verarbeitung zur Bereitstellung der angeforderten
          Funktionen erforderlich ist, sowie Art. 6 Abs. 1 lit. f DSGVO für
          Betriebssicherheit und Missbrauchsabwehr. Die Speicherfristen
          technischer Protokolle richten sich nach den Einstellungen und
          Aufbewahrungsregeln der jeweiligen Anbieter.
        </p>
        <p>
          Weitere Informationen:{" "}
          <a
            className="underline underline-offset-4"
            href="https://vercel.com/legal/privacy-notice"
            target="_blank"
            rel="noopener noreferrer"
          >
            Vercel
          </a>
          ,{" "}
          <a
            className="underline underline-offset-4"
            href="https://render.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Render
          </a>{" "}
          und{" "}
          <a
            className="underline underline-offset-4"
            href="https://www.mongodb.com/legal/privacy/privacy-policy"
            target="_blank"
            rel="noopener noreferrer"
          >
            MongoDB
          </a>
          .
        </p>
      </Section>

      <Section title="3. Registrierung, Konto und Nutzungsinhalte">
        <p>
          Bei der Registrierung und Nutzung verarbeitet RoleNaviq insbesondere:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Vorname, Nachname und E-Mail-Adresse;</li>
          <li>einen Passwort-Hash bei Verwendung eines Passwortkontos;</li>
          <li>
            Bewerbungsdaten wie Unternehmen, Position, Stellenlink,
            Stellenbeschreibung, Standort, Beschäftigungsart, Technologien,
            Gehaltsangaben, Status und Bewerbungs- bzw. Interviewtermine;
          </li>
          <li>
            Notizen, nächste Schritte, Follow-up-Aufgaben, Fälligkeit und
            Erledigungsstatus;
          </li>
          <li>
            Interviewvorbereitung, gespeicherte Antworten und Notizen, erledigte
            Aufgaben sowie Ergebnisse von Übungssitzungen.
          </li>
        </ul>
        <p>
          Bewerbungen können als CSV importiert und exportiert werden. Beim
          Import wird der Inhalt an die API übertragen und in Datensätze
          übernommen; die ursprüngliche CSV-Datei wird nicht als separate Datei
          gespeichert. Exportdaten werden als Datei an Ihren Browser
          zurückgegeben.
        </p>
        <p>
          Die Inhalte werden zur Bereitstellung der von Ihnen angeforderten
          Funktionen verarbeitet. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b
          DSGVO. Bitte geben Sie keine besonderen Kategorien personenbezogener
          Daten im Sinne von Art. 9 DSGVO ein, sofern dies nicht unbedingt
          erforderlich und rechtlich zulässig ist.
        </p>
      </Section>

      <Section title="4. Anmeldung mit Google">
        <p>
          Sofern Google Sign-in aktiviert ist und Sie diese Anmeldemethode
          wählen, wird der Vorgang über Google OpenID Connect durchgeführt.
          RoleNaviq fordert die Bereiche <code>openid</code>, <code>email</code>
          und <code>profile</code> an. Nach erfolgreicher Prüfung werden die
          Google-Konto-ID sowie die bestätigte E-Mail-Adresse und – soweit von
          Google bereitgestellt – Vor- und Nachname Ihrem RoleNaviq-Konto
          zugeordnet.
        </p>
        <p>
          RoleNaviq fordert keinen Zugriff auf Google Drive, Kontakte oder
          andere Google-Dienste an und speichert keine Google Access- oder
          Refresh-Tokens dauerhaft. Für Googles Verarbeitung gelten zusätzlich
          die{" "}
          <a
            className="underline underline-offset-4"
            href="https://policies.google.com/privacy?hl=de"
            target="_blank"
            rel="noopener noreferrer"
          >
            Datenschutzbestimmungen von Google
          </a>
          . Rechtsgrundlage für diese gewählte Anmeldemethode ist Art. 6 Abs. 1
          lit. b DSGVO.
        </p>
      </Section>

      <Section title="5. Cookies und lokale Speicherung">
        <p>
          RoleNaviq verwendet technisch notwendige Cookies für Anmeldung und
          Authentifizierung:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Das Cookie <code>token</code> enthält ein signiertes
            Authentifizierungstoken. Es ist für JavaScript nicht zugänglich
            (HttpOnly), wird in der Produktion nur über HTTPS übertragen
            (Secure) und hat eine maximale Laufzeit von sieben Tagen.
          </li>
          <li>
            Während des Google-Anmeldevorgangs kann vorübergehend das signierte
            Cookie <code>google_oidc</code> verwendet werden. Es ist HttpOnly,
            wird in der Produktion Secure übertragen und höchstens zehn Minuten
            gespeichert.
          </li>
        </ul>
        <p>
          Diese Cookies sind erforderlich, um den ausdrücklich gewünschten Login
          und die sichere Zuordnung von Anfragen zu Ihrem Konto bereitzustellen.
          Sie werden nicht für Werbung oder websiteübergreifendes Tracking
          verwendet. Für unbedingt erforderliche Speicherungen bzw. Zugriffe
          kann die Ausnahme nach § 25 Abs. 2 Nr. 2 TDDDG gelten. Die konkrete
          rechtliche Bewertung hängt von der tatsächlichen Konfiguration und
          Nutzung ab.
        </p>
        <p>
          Im geprüften Anwendungscode ist derzeit kein zusätzlicher Webanalyse-
          oder Werbe-Trackingdienst eingebunden.
        </p>
      </Section>

      <Section title="6. Empfänger und mögliche Drittlandübermittlungen">
        <p>
          Vercel, Render und MongoDB Atlas werden als technische Dienstleister
          für Bereitstellung, API-Betrieb und Datenbankspeicherung eingesetzt.
          Google ist beteiligt, wenn Sie Google Sign-in wählen. Die Anbieter
          können eigene Unterauftragsverarbeiter einsetzen.
        </p>
        <p>
          Die konkrete Speicherregion der Vercel-Projekte, des Render-Dienstes
          und des MongoDB-Atlas-Clusters wird durch die jeweiligen
          Kontoeinstellungen und Deployment-Konfigurationen bestimmt und muss
          vom Betreiber dort geprüft werden. Je nach Anbieterbetrieb kann eine
          Verarbeitung auch außerhalb des Europäischen Wirtschaftsraums
          stattfinden. Soweit erforderlich, müssen hierfür die jeweils
          anwendbaren Garantien nach Kapitel V DSGVO – etwa ein
          Angemessenheitsbeschluss oder Standardvertragsklauseln – bestehen.
        </p>
        <p>
          Bewerbungs- und Interviewdaten werden von RoleNaviq nicht automatisch
          an Arbeitgeber, Jobbörsen oder Personalvermittlungen übermittelt.
        </p>
      </Section>

      <Section title="7. Speicherdauer und Löschung">
        <p>
          Reguläre Konten und die darin gespeicherten Inhalte haben derzeit
          keine automatische Ablaufzeit. Die Daten bleiben gespeichert, solange
          das Konto besteht und die Bereitstellung des Dienstes gewünscht ist.
        </p>
        <p>
          Gesonderte Demo-Arbeitsbereiche laufen nach sieben Tagen ab und werden
          anschließend über die automatische Ablaufbereinigung der Datenbank
          gelöscht. Technische Protokolle bei Hosting- und
          Infrastruktur-Anbietern können abweichenden Speicherfristen
          unterliegen.
        </p>
        <p>
          Die aktuelle Anwendung bietet keine Selbstbedienungsfunktion zum
          Löschen des gesamten Kontos. Sie können die Löschung Ihres Kontos und
          der zugehörigen Daten per E-Mail an{" "}
          <a
            className="underline underline-offset-4"
            href="mailto:faisalh.iu@gmail.com"
          >
            faisalh.iu@gmail.com
          </a>{" "}
          anfordern. Gesetzliche Aufbewahrungspflichten und technisch
          erforderliche Sicherungskopien bleiben hiervon unberührt, soweit sie
          im Einzelfall anwendbar sind.
        </p>
      </Section>

      <Section title="8. Ihre Rechte und Beschwerdemöglichkeit">
        <p>
          Nach Maßgabe der gesetzlichen Voraussetzungen haben Sie das Recht auf
          Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17),
          Einschränkung (Art. 18), Datenübertragbarkeit (Art. 20) und
          Widerspruch gegen Verarbeitungen auf Grundlage von Art. 6 Abs. 1 lit.
          f DSGVO (Art. 21). Sie können Ihre Rechte über die oben genannte
          E-Mail-Adresse ausüben.
        </p>
        <p>
          Sie können sich außerdem bei einer Datenschutzaufsichtsbehörde
          beschweren (Art. 77 DSGVO). Zuständig für Baden-Württemberg ist der
          Landesbeauftragte für den Datenschutz und die Informationsfreiheit
          Baden-Württemberg (LfDI BW):
        </p>
        <p>
          Heilbronner Straße 35, 70191 Stuttgart
          <br />
          Postfach 10 29 32, 70025 Stuttgart
          <br />
          E-Mail:{" "}
          <a
            className="underline underline-offset-4"
            href="mailto:poststelle@lfdi.bwl.de"
          >
            poststelle@lfdi.bwl.de
          </a>
          <br />
          <a
            className="underline underline-offset-4"
            href="https://www.baden-wuerttemberg.datenschutz.de/beschwerde/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Informationen zur Beschwerde
          </a>
        </p>
      </Section>

      <Section title="9. Sicherheit und automatisierte Entscheidungen">
        <p>
          Passwörter werden nicht im Klartext gespeichert, sondern mit bcrypt
          gehasht. Authentifizierungstokens befinden sich in HttpOnly-Cookies.
          Serverseitige Zugriffskontrollen ordnen Anwendungsdaten dem
          angemeldeten Konto zu. Eine vollständige Sicherheit der
          Datenübertragung oder -speicherung kann dennoch nicht garantiert
          werden.
        </p>
        <p>
          RoleNaviq trifft keine automatisierten Entscheidungen mit rechtlicher
          oder ähnlich erheblicher Wirkung im Sinne von Art. 22 DSGVO und
          erstellt keine Werbeprofile.
        </p>
      </Section>

      <EnglishVersion>
        <section>
          <h2 className="font-semibold text-foreground">1. Data controller</h2>
          <p>
            The controller is Md Faisal Hossain. The postal address is shown in
            the{" "}
            <Link className="underline underline-offset-4" to="/impressum">
              Impressum
            </Link>
            . Contact:{" "}
            <a
              className="underline underline-offset-4"
              href="mailto:faisalh.iu@gmail.com"
            >
              faisalh.iu@gmail.com
            </a>
            .
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-foreground">
            2. Hosting and technical access data
          </h2>
          <p>
            The React web application and Angular Interview Prep app are
            delivered through Vercel. The Express API runs on Render, and
            account and application data are stored in MongoDB Atlas. Requests
            to the API are forwarded by Vercel to the API service.
          </p>
          <p>
            Infrastructure providers may process technically necessary
            information such as IP address, date/time, requested URL,
            browser/device information, request metadata and error or security
            information. The API also applies IP-based request limiting to
            prevent abuse. This processing is necessary to provide and secure
            the service. The legal bases are Article 6(1)(b) GDPR for the
            requested service and Article 6(1)(f) GDPR for security and abuse
            prevention. Provider log retention is governed by their own settings
            and policies.
          </p>
          <p>
            Provider privacy notices:{" "}
            <a
              className="underline underline-offset-4"
              href="https://vercel.com/legal/privacy-notice"
              target="_blank"
              rel="noopener noreferrer"
            >
              Vercel
            </a>
            ,{" "}
            <a
              className="underline underline-offset-4"
              href="https://render.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
            >
              Render
            </a>{" "}
            and{" "}
            <a
              className="underline underline-offset-4"
              href="https://www.mongodb.com/legal/privacy/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
            >
              MongoDB
            </a>
            .
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-foreground">
            3. Accounts and user content
          </h2>
          <p>
            RoleNaviq processes first and last name, email address, a password
            hash for password accounts, and application details including
            company, position, job links and descriptions, location, employment
            type, technologies, salary information, status and
            application/interview dates. It also stores notes, follow-up
            actions, interview-preparation notes and answers, completed tasks
            and practice-session results.
          </p>
          <p>
            CSV imports are sent to the API and converted into application
            records; the original CSV is not stored as a separate file. Exported
            CSV data is returned to your browser. The service uses this
            information to provide the functions you request under Article
            6(1)(b) GDPR. Please do not enter special categories of personal
            data under Article 9 GDPR unless strictly necessary and lawful.
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-foreground">4. Google sign-in</h2>
          <p>
            If Google sign-in is enabled and you choose it, authentication uses
            Google OpenID Connect. RoleNaviq requests only the
            <code> openid</code>, <code>email</code> and <code>profile</code>
            scopes. After validation, the Google account identifier, verified
            email and, where provided, first and last name are associated with
            your RoleNaviq account. RoleNaviq does not request access to Google
            Drive or contacts and does not persist Google access or refresh
            tokens. Google's
            <a
              className="underline underline-offset-4"
              href="https://policies.google.com/privacy?hl=en"
              target="_blank"
              rel="noopener noreferrer"
            >
              {" "}
              Privacy Policy
            </a>
            also applies to Google's processing.
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-foreground">
            5. Cookies and local storage
          </h2>
          <p>
            RoleNaviq uses technically necessary authentication cookies. The{" "}
            <code>token</code> cookie contains a signed authentication token, is
            HttpOnly, Secure in production and has a maximum lifetime of seven
            days. During Google sign-in, a signed
            <code> google_oidc</code> transaction cookie may be used for up to
            ten minutes; it is HttpOnly and Secure in production.
          </p>
          <p>
            These cookies are needed for the login you request and are not used
            for advertising or cross-site tracking. The exemption for strictly
            necessary storage/access under Section 25(2)(2) TDDDG may apply; the
            legal assessment depends on the actual configuration and use. No
            separate web analytics or advertising tracker is currently
            integrated into the reviewed application code.
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-foreground">
            6. Recipients and international transfers
          </h2>
          <p>
            Vercel, Render and MongoDB Atlas are technical providers for
            hosting, API operation and database storage. Google is involved only
            when you choose Google sign-in. Providers may use sub-processors.
            The actual storage region for each Vercel project, Render service
            and MongoDB Atlas cluster depends on the relevant account and
            deployment settings and must be checked by the operator. Depending
            on provider operations, processing may also occur outside the EEA.
            Where required, transfers must rely on an applicable Chapter V GDPR
            safeguard, such as an adequacy decision or Standard Contractual
            Clauses.
          </p>
          <p>
            RoleNaviq does not automatically send your application or interview
            information to employers, job boards or recruiters.
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-foreground">
            7. Retention and deletion
          </h2>
          <p>
            Regular accounts and their content do not currently have an
            automatic expiry and are retained while the account remains active
            and the service is used. Separate demo workspaces expire after seven
            days and are then removed by the database's automatic expiry
            cleanup. Infrastructure providers may retain technical logs for
            separate periods under their own policies.
          </p>
          <p>
            The current application does not provide self-service deletion of an
            entire account. You can request deletion of your account and
            associated data by emailing{" "}
            <a
              className="underline underline-offset-4"
              href="mailto:faisalh.iu@gmail.com"
            >
              faisalh.iu@gmail.com
            </a>
            . Applicable statutory retention and necessary backups may remain
            where required.
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-foreground">
            8. Your rights and supervisory authority
          </h2>
          <p>
            Subject to legal requirements, you have rights of access,
            rectification, erasure, restriction, data portability and objection
            to processing based on Article 6(1)(f) GDPR. You can exercise these
            rights using the contact email above. You may also complain under
            Article 77 GDPR to the State Commissioner for Data Protection and
            Freedom of Information Baden-Württemberg:
          </p>
          <p>
            Heilbronner Straße 35, 70191 Stuttgart, Germany
            <br />
            Postfach 10 29 32, 70025 Stuttgart
            <br />
            <a
              className="underline underline-offset-4"
              href="mailto:poststelle@lfdi.bwl.de"
            >
              poststelle@lfdi.bwl.de
            </a>
            <br />
            <a
              className="underline underline-offset-4"
              href="https://www.baden-wuerttemberg.datenschutz.de/beschwerde/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Complaint information
            </a>
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-foreground">
            9. Security and automated decisions
          </h2>
          <p>
            Passwords are hashed using bcrypt and are not stored in plaintext.
            Authentication tokens are held in HttpOnly cookies. Server-side
            access controls associate application data with the signed-in
            account. Complete security cannot be guaranteed. RoleNaviq does not
            make automated decisions with legal or similarly significant effects
            under Article 22 GDPR and does not create advertising profiles.
          </p>
        </section>
      </EnglishVersion>
    </LegalShell>
  );
}
