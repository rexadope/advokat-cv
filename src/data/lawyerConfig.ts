export type SocialPlatformId =
  | 'vk'
  | 'telegram'
  | 'whatsapp'
  | 'instagram'
  | 'max'
  | 'facebook';

export interface SocialChannelLink {
  id: SocialPlatformId;
  name: string;
  shortName: string;
  handle: string;
  url: string;
  formatLabel: string;
}

/**
 * ЦЕНТРАЛЬНАЯ КОНФИГУРАЦИЯ ПРОФИЛЯ АДВОКАТА
 */
export const LAWYER_CONFIG = {
  domain: 'advokat.cv',
  siteUrl: 'https://advokat.cv',
  fullName: 'Наумов Михаил Михайлович',
  shortName: 'Наумов М. М.',
  monogram: 'МН',
  roleTitle: 'Адвокат',
  subtitle:
    'Защита по уголовным делам, военное право, семейные и наследственные конфликты, сделки с недвижимостью, банкротство и арбитражные споры бизнеса.',
  barChamber: 'Адвокатская палата Омской области',
  collegiumBranch:
    '4-й филиал негосударственной некоммерческой организации «Омская областная коллегия адвокатов»',
  collegiumShort: '4-й филиал ННО «Омская областная коллегия адвокатов»',
  city: 'г. Омск',
  regionCoverage: 'Очный приём в Омске и работа по всей России',
  officeAddress: '644020, г. Омск, ул. Серова, д. 18',
  consultationFormat: 'Очный приём в адвокатском кабинете и защищённые онлайн-консультации по РФ',
  phoneDisplay: '+7 (909) 537-26-22',
  phoneRaw: '79095372622',
  email: 'advokatnaumov55@gmail.com',
  schedule: 'Пн–Сб с 09:00 до 21:00, срочный выезд при задержании и обыске круглосуточно',
  defaultHandle: '@advokat_naumov',
  telegramUsername: 'advokat_naumov',
  whatsappPhoneRaw: '79095372622',
  socialChannels: [
    {
      id: 'vk',
      name: 'ВКонтакте',
      shortName: 'ВК',
      handle: 'vk.com/advokat_naumov',
      url: 'https://vk.com/advokat_naumov',
      formatLabel: 'Сообщество юридической практики',
    },
    {
      id: 'telegram',
      name: 'Telegram',
      shortName: 'TG',
      handle: '@advokat_naumov',
      url: 'https://t.me/advokat_naumov',
      formatLabel: 'Официальный канал и связь',
    },
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      shortName: 'WA',
      handle: 'chat.whatsapp.com/GRD470ViW5p6iQGCq9xer2',
      url: 'https://chat.whatsapp.com/GRD470ViW5p6iQGCq9xer2',
      formatLabel: 'Сообщество / чат WhatsApp',
    },
    {
      id: 'instagram',
      name: 'Instagram',
      shortName: 'IG',
      handle: '@advokat_naumov',
      url: 'https://instagram.com/advokat_naumov',
      formatLabel: 'Профессиональный профиль',
    },
    {
      id: 'max',
      name: 'MAX',
      shortName: 'MAX',
      handle: 'max.ru/channel_advokatlow',
      url: 'https://max.ru/channel_advokatlow',
      formatLabel: 'Официальный канал в мессенджере MAX',
    },
    {
      id: 'facebook',
      name: 'Facebook',
      shortName: 'FB',
      handle: 'fb.com/advokat_naumov',
      url: 'https://facebook.com/advokat_naumov',
      formatLabel: 'Публичная страница',
    },
  ] satisfies SocialChannelLink[],
};
