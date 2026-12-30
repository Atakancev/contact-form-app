import type { Metadata } from 'next';
import { TermsPage } from '../legal-core';

export const metadata: Metadata = {
  title: 'Rakunido: Nutzungsbedingungen / Terms of Use / Kullanım Koşulları',
  description: 'Nutzungsbedingungen für Rakunido: Konto und Schlüssel, Gruppen, Geldbeträge, KI, Haftung und Kontakt.',
};

const shared = { app: 'Rakunido', privacy: '/rakunido-privacy-policy', ios: true, community: true, ai: true } as const;

export default function RakunidoTermsOfUse() {
  return (
    <TermsPage
      versions={[
        { ...shared, lang: 'de', updated: '30. Dezember 2026',
          about: 'Rakunido ist eine App für das Zusammenleben: Aufgaben, Einkaufslisten, gemeinsame Ausgaben, Verliehenes, Pläne, Zettel und Chat in privaten Gruppen. Die App ist kostenlos und zeigt keine Werbung. Kostenpflichtige Extras gibt es zurzeit nicht. Falls sie später dazukommen, siehst du Preis und Bedingungen, bevor du etwas bestellst.',
          age: 'Die App ist für Personen ab 16 Jahren. Jüngere dürfen sie nur mit Zustimmung der Eltern oder Sorgeberechtigten nutzen.',
          extra: [
            { title: 'Dein Schlüssel', body: ['Rakunido hat kein Passwort. Mit deinem geheimen Schlüssel oder einer gespeicherten E-Mail-Adresse kommst du auf einem neuen Gerät wieder in dein Konto. Bewahre den Schlüssel sicher auf und gib ihn niemandem. Wir speichern nur einen Fingerabdruck davon und können ihn dir nicht noch einmal zeigen.'] },
            { title: 'Geld in der App', body: ['Rakunido rechnet aus, wer wem etwas schuldet. Die App überweist kein Geld und ist keine Bank. Die Beträge stammen von euch. Prüft sie, bevor ihr bezahlt. Der Vertrag über geliehenes Geld oder geliehene Dinge besteht nur zwischen den beteiligten Personen.'] },
            { title: 'Gruppen und andere Menschen', body: ['Was du in einer Gruppe einträgst, sehen alle in dieser Gruppe. Trag über andere nur ein, was sie dort auch lesen dürften. Wenn du die Gruppe verlässt oder dein Konto löschst, bleiben gemeinsame Ausgaben und Zettel ohne deinen Namen erhalten, damit die Abrechnung der anderen stimmt.'] },
          ] },
        { ...shared, lang: 'en', updated: 'December 30, 2026',
          about: 'Rakunido is an app for living together: chores, shopping lists, shared expenses, things you have lent, plans, notes and chat in private groups. The app is free and shows no ads. There are no paid extras at the moment. If we add some later, you will see the price and terms before you order anything. The app itself is in German.',
          age: 'The app is for people aged 16 and over. Younger people may only use it with the consent of a parent or guardian.',
          extra: [
            { title: 'Your key', body: ['Rakunido has no password. Your secret key or a saved email address gets you back into your account on a new device. Keep the key safe and do not give it to anyone. We store only a fingerprint of it and cannot show it to you again.'] },
            { title: 'Money in the app', body: ['Rakunido works out who owes whom. It does not transfer money and is not a bank. The amounts come from you and your group. Check them before you pay. Any agreement about lent money or things exists only between the people involved.'] },
            { title: 'Groups and other people', body: ['Everyone in a group sees what you add to it. Only write things about others that they could read there too. If you leave a group or delete your account, shared expenses and notes stay without your name, so that the others’ accounts remain correct.'] },
          ] },
        { ...shared, lang: 'tr', updated: '30 Aralık 2026',
          about: 'Rakunido birlikte yaşamak için bir uygulamadır: özel gruplarda ev işleri, alışveriş listeleri, ortak masraflar, ödünç verilenler, planlar, notlar ve sohbet. Uygulama ücretsizdir ve reklam göstermez. Şu anda ücretli ek özellik yoktur. İleride eklenirse fiyatı ve koşulları sipariş vermeden önce görürsün. Uygulamanın dili Almancadır.',
          age: 'Uygulama 16 yaş ve üzeri içindir. Daha küçükler yalnızca velisinin veya vasisinin izniyle kullanabilir.',
          extra: [
            { title: 'Anahtarın', body: ['Rakunido’da şifre yoktur. Yeni bir cihazda hesabına gizli anahtarınla veya kaydettiğin e-posta adresiyle dönersin. Anahtarı güvenli bir yerde sakla ve kimseye verme. Biz yalnızca onun parmak izini saklarız, sana yeniden gösteremeyiz.'] },
            { title: 'Uygulamada para', body: ['Rakunido kimin kime borçlu olduğunu hesaplar. Para göndermez ve banka değildir. Tutarları siz girersiniz. Ödemeden önce kontrol edin. Ödünç verilen para veya eşyayla ilgili anlaşma yalnızca ilgili kişiler arasındadır.'] },
            { title: 'Gruplar ve başkaları', body: ['Bir gruba eklediğin her şeyi o gruptaki herkes görür. Başkaları hakkında yalnızca orada kendilerinin de okuyabileceği şeyleri yaz. Gruptan ayrılırsan veya hesabını silersen ortak masraflar ve notlar adın olmadan kalır; böylece diğerlerinin hesabı doğru kalır.'] },
          ] },
      ]}
    />
  );
}
