import { Wrench, Snowflake, Wind, Droplets, Tv, Zap, MonitorSmartphone, Shield, Clock, IndianRupee } from 'lucide-react';

export const SERVICES = [
  {
    id: 'ac',
    title: 'AC Service & Repair',
    desc: 'Gas refill, not cooling, compressor noise, water leakage, or annual servicing.',
    tag: 'SAME-DAY',
    icon: Snowflake,
    category: 'cooling'
  },
  {
    id: 'fridge',
    title: 'Refrigerator',
    desc: 'Cooling issues, gas leak, thermostat failure, or door seal replacement.',
    tag: 'POPULAR',
    icon: Wind,
    category: 'cooling'
  },
  {
    id: 'wm',
    title: 'Washing Machine',
    desc: 'Not spinning, water draining issues, motherboard fault, or loud noise.',
    tag: 'FAST FIX',
    icon: Droplets,
    category: 'appliances'
  },
  {
    id: 'ro',
    title: 'RO Water Purifier',
    desc: 'Filter change, motor repair, low water flow, or foul taste.',
    tag: 'ESSENTIAL',
    icon: Zap,
    category: 'appliances'
  },
  {
    id: 'tv',
    title: 'Television',
    desc: 'Display issues, no sound, panel replacement, or mounting.',
    tag: 'HOME',
    icon: Tv,
    category: 'electronics'
  },
  {
    id: 'mobile',
    title: 'Mobile & Laptop',
    desc: 'Screen replacement, battery drain, keyboard issue, or software crash.',
    tag: 'EXPERT',
    icon: MonitorSmartphone,
    category: 'electronics'
  }
];

export const PRICING_BOARD = [
  { job: 'AC Gas Refill', desc: '1 to 2 ton split or window AC', amt: '₹1,200 – ₹2,200' },
  { job: 'Washing Machine Motor', desc: 'Fully automatic top load', amt: '₹1,500 – ₹2,500' },
  { job: 'RO Filter Kit Change', desc: 'Original filters + membrane', amt: '₹1,800 – ₹2,800' },
  { job: 'Fridge Thermostat', desc: 'Single/Double door models', amt: '₹800 – ₹1,200' },
];

export const PROCESS_STEPS = [
  { num: '01', title: 'Book a technician', desc: 'Call us or use the AI diagnoser to log your issue instantly.' },
  { num: '02', title: 'Get an estimate', desc: 'Know the upfront cost and visiting charges before we arrive.' },
  { num: '03', title: 'Doorstep repair', desc: 'Our verified technician arrives and fixes the issue on the spot.' },
  { num: '04', title: 'Pay & Relax', desc: 'Pay online or in cash, and enjoy a 6-month service warranty.' },
];

export const FAQS = [
  { q: 'Is there a visiting charge?', a: 'Yes, we charge a nominal visiting fee of ₹99. However, this fee is completely waived off if you proceed with the repair.' },
  { q: 'Do you provide a warranty on parts?', a: 'We offer a 6-month warranty on most spare parts and a 30-day warranty on the repair service itself.' },
  { q: 'How quickly can a technician arrive?', a: 'Our average arrival time is 75 minutes. For peak summer days (AC repairs), it might take up to 3 hours depending on your pincode.' },
];
