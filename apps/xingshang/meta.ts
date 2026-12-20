import type { AppMeta } from '../../shared/types';

export const meta: AppMeta = {
  id: 'xingshang',
  name: { en: 'Caravan', zh: '行商' },
  description: {
    en: 'Pick 3 of 6 companions for a Sogdian caravan on the Silk Road in 732 AD and watch bandits, officials, weather and disease play out over three round trips between Chang\'an and Samarkand.',
    zh: '开元二十年的丝路：从 6 位伙伴里挑 3 位组成粟特驼队，在长安和撒马尔罕之间往返八趟，盗匪、官府、天气、疾病自动发生，换人、升级，看谁赚得最多。',
  },
  icon: new URL('./icon.svg', import.meta.url).href,
  languages: ['zh'],
  tags: ['game', 'history'],
  status: 'experimental',
  added: '2026-12-19',
};
