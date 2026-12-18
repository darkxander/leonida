// Réglages du site, à modifier à la main.
window.GTA6_CONFIG = {
  // Numéro de version affiché en bas de page : à augmenter à chaque mise à jour notable.
  version: '1.13.3',
  // Pages de dons, une par langue du site (Tipeee pour le public français, Ko-fi pour l'anglais).
  // Vide = bouton masqué pour cette langue.
  donate: {
    fr: { url: 'https://fr.tipeee.com/leonidaguide', name: 'Tipeee' },
    en: { url: 'https://ko-fi.com/leonidaguide', name: 'Ko-fi' }
  },
  // Compteur de visites GoatCounter (sans cookie) : le nom choisi à l'inscription, par exemple 'leonida'
  // pour https://leonida.goatcounter.com. Vide = aucun comptage, aucune requête envoyée.
  goatcounter: 'leonidaguide',
  // Comptes et synchronisation de l'avancement (Supabase) : adresse du projet (https://xxxx.supabase.co)
  // et clé publique (« anon » ou « publishable » : elle est faite pour être visible, la sécurité vient
  // des règles de la base, voir tools/supabase.sql). Vides = pas de connexion sur le site.
  supabaseUrl: 'https://egbaygdovuvlprzobnjj.supabase.co',
  supabaseKey: 'sb_publishable_2PIXHtXpabrnjfGDOl2IrQ_Q0jkuGof',
  // Adresse e-mail des retours, visible publiquement sur le site. Vide = bouton masqué.
  feedbackEmail: 'guideleonida@gmail.com'
};
