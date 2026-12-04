/*
 * EDIT THIS FILE to update website plan details.
 * These are public plan descriptions only. Never put customer names, phone numbers, or investment records here.
 * After editing, save and publish the site again; the plan cards and calculator read from this file.
 */
window.PRUTHALI_PLANS = [
  {
    name: 'मासिक निवेश योजना (18 महीने)',
    subtitle: 'अनुशासित मासिक निवेश',
    amountLabel: '₹ 1,000 / 2,000 / 3,000+',
    periodLabel: '/month',
    months: 18,
    investmentType: 'monthly',
    minimumAmount: 1000,
    calculatorDefaultAmount: 1000,
    goalPercent: 50,
    accent: 'lavender',
    badge: ''
  },
  {
    name: 'मासिक निवेश योजना (24 महीने)',
    subtitle: 'दीर्घकालिक पूंजी प्रबंधन',
    amountLabel: '₹ 1,000 / 2,000 / 3,000+',
    periodLabel: '/month',
    months: 24,
    investmentType: 'monthly',
    minimumAmount: 1000,
    calculatorDefaultAmount: 1000,
    goalPercent: 100,
    accent: 'mint',
    badge: 'लोकप्रिय'
  },
  {
    name: 'एकमुश्त निवेश योजना',
    subtitle: 'मध्यम से दीर्घ अवधि',
    amountLabel: '₹ 10,000+',
    periodLabel: 'एक बार',
    months: 12,
    investmentType: 'one-time',
    minimumAmount: 10000,
    calculatorDefaultAmount: 10000,
    goalPercent: 100,
    accent: 'yellow',
    badge: ''
  }
];
