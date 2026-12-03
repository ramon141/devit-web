import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import itCommon from './locales/it/core/common.json'
import itErrors from './locales/it/core/errors.json'
import itAgenda from './locales/it/crm/agenda.json'
import itAmministrazione from './locales/it/admin/amministrazione.json'
import itClientes from './locales/it/crm/clientes.json'
import itComponentes from './locales/it/admin/componentes.json'
import itHome from './locales/it/admin/home.json'
import itImoveis from './locales/it/crm/imoveis.json'
import itLogin from './locales/it/core/login.json'
import itMarketing from './locales/it/crm/marketing.json'
import itNotifiche from './locales/it/core/notifiche.json'
import itOperazioni from './locales/it/admin/operazioni.json'
import itProfilo from './locales/it/core/profilo.json'
import itProposte from './locales/it/crm/proposte.json'
import itPublicSite from './locales/it/site/publicSite.json'
import itSite from './locales/it/site/site.json'
import itStatistiche from './locales/it/admin/statistiche.json'

import ptCommon from './locales/pt/core/common.json'
import ptErrors from './locales/pt/core/errors.json'
import ptAgenda from './locales/pt/crm/agenda.json'
import ptAmministrazione from './locales/pt/admin/amministrazione.json'
import ptClientes from './locales/pt/crm/clientes.json'
import ptComponentes from './locales/pt/admin/componentes.json'
import ptHome from './locales/pt/admin/home.json'
import ptImoveis from './locales/pt/crm/imoveis.json'
import ptLogin from './locales/pt/core/login.json'
import ptMarketing from './locales/pt/crm/marketing.json'
import ptNotifiche from './locales/pt/core/notifiche.json'
import ptOperazioni from './locales/pt/admin/operazioni.json'
import ptProfilo from './locales/pt/core/profilo.json'
import ptProposte from './locales/pt/crm/proposte.json'
import ptPublicSite from './locales/pt/site/publicSite.json'
import ptSite from './locales/pt/site/site.json'
import ptStatistiche from './locales/pt/admin/statistiche.json'

const LANG_KEY = 'lang'

const savedLang = localStorage.getItem(LANG_KEY)

i18n.use(initReactI18next).init({
  resources: {
    it: {
      common: itCommon,
      errors: itErrors,
      agenda: itAgenda,
      amministrazione: itAmministrazione,
      clientes: itClientes,
      componentes: itComponentes,
      home: itHome,
      imoveis: itImoveis,
      login: itLogin,
      marketing: itMarketing,
      notifiche: itNotifiche,
      operazioni: itOperazioni,
      profilo: itProfilo,
      proposte: itProposte,
      publicSite: itPublicSite,
      site: itSite,
      statistiche: itStatistiche,
    },
    pt: {
      common: ptCommon,
      errors: ptErrors,
      agenda: ptAgenda,
      amministrazione: ptAmministrazione,
      clientes: ptClientes,
      componentes: ptComponentes,
      home: ptHome,
      imoveis: ptImoveis,
      login: ptLogin,
      marketing: ptMarketing,
      notifiche: ptNotifiche,
      operazioni: ptOperazioni,
      profilo: ptProfilo,
      proposte: ptProposte,
      publicSite: ptPublicSite,
      site: ptSite,
      statistiche: ptStatistiche,
    },
  },
  lng: savedLang ?? 'it',
  fallbackLng: 'it',
  defaultNS: 'common',
  ns: [
    'common',
    'errors',
    'agenda',
    'amministrazione',
    'clientes',
    'componentes',
    'home',
    'imoveis',
    'login',
    'marketing',
    'notifiche',
    'operazioni',
    'profilo',
    'proposte',
    'publicSite',
    'site',
    'statistiche',
  ],
  interpolation: { escapeValue: false },
})

i18n.on('languageChanged', (lng) => {
  localStorage.setItem(LANG_KEY, lng)
})

export default i18n
