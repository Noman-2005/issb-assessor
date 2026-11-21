export type Observance = {
  id: string;
  month: number;
  day: number;
  dateLabel: string;
  name: string;
  tone: "celebration" | "remembrance";
  panel: string;
  bands: string[];
  bannerText: string;
  heroText: string;
  greeting: string;
  body: string;
  closing?: string;
    extra?: string;
};

export const OBSERVANCES: Observance[] = [
      {
    id: "east-bengal-regiment",
    month: 2,
    day: 15,
    dateLabel: "15 February",
    name: "Raising Day of the East Bengal Regiment",
    tone: "celebration",
    panel: "#470a04",
    bands: ["#a57b3f", "#dbdbdb"],
    bannerText: "Honouring the East Bengal Regiment, raised at Kurmitola in 1948",
    heroText:
      "Today we honour the East Bengal Regiment, raised at Kurmitola, Dhaka, in 1948.",
    greeting: "Warm wishes on Raising Day",
    body:
      "On the 15th February 1948, the East Bengal Regiment was raised at Kurmitola, Dhaka under the prudent leadership of late Major Mohammad Abdul Gani.",
    extra:
      "During the 1965 Indo-Pakistan War (September 6-22, 1965), the 1st East Bengal Regiment ('Senior Tigers') played a prominent role in defending Lahore in West Pakistan. Deployed in the Bedian, Khem Karan, and Kasur sector along the Bambawali-Ravi-Bedian (BRB) canal, Bengali troops held their positions against Indian advances and inflicted heavy casualties.",
  },
  {
    id: "martyred-army",
    month: 2,
    day: 25,
    dateLabel: "25 February",
    name: "Jatiya Shaheed Sena Dibash",
    tone: "remembrance",
    panel: "#0f0f10",
    bands: ["#71717a"],
    bannerText: "In solemn remembrance of the Army officers martyred at Pilkhana",
    heroText:
      "In solemn remembrance. We honour the 57 Army officers martyred at Pilkhana in 2009.",
    greeting: "With deepest respect",
    body:
      "On 25 February 2009, 57 officers of the Bangladesh Army lost their lives at Pilkhana, Dhaka. Today we remember them with gratitude and sorrow, and we stand with the families who carry their loss.",
    closing: "Please observe a moment of silence.",
  },
  {
    id: "peacekeepers",
    month: 5,
    day: 29,
    dateLabel: "29 May",
    name: "International Day of UN Peacekeepers",
    tone: "celebration",
    panel: "#005b83",
    bands: ["#009edb"],
    bannerText: "Honouring Bangladesh's peacekeepers serving under the UN flag",
    heroText:
      "Today we honour those who serve in blue helmets, far from home, for peace.",
    greeting: "Honouring our peacekeepers",
    body:
      "Observed each year on 29 May, the International Day of UN Peacekeepers pays tribute to everyone who serves in United Nations peace operations and remembers those who gave their lives. Bangladesh has served in UN peacekeeping since 1988 and has long been among its largest troop contributors.",
  },
  {
    id: "air-force",
    month: 9,
    day: 28,
    dateLabel: "28 September",
    name: "Bangladesh Air Force Day",
    tone: "celebration",
    panel: "#0a3566",
    bands: ["#4da6ff"],
    bannerText: "Honouring the men and women of the Bangladesh Air Force",
    heroText:
      "Today we honour the airmen and airwomen who guard the skies of Bangladesh.",
    greeting: "Warm wishes on Air Force Day",
    body:
      "The Bangladesh Air Force traces its beginning to 28 September 1971, when it began its journey through Operation Kilo Flight during the Liberation War. We salute every airman and airwoman who guards the nation's skies with skill and courage.",
  },
  {
    id: "armed-forces",
    month: 11,
    day: 21,
    dateLabel: "21 November",
    name: "Armed Forces Day",
    tone: "celebration",
    panel: "#0b1f5c",
    bands: ["#e11d2e", "#4da6ff"],
    bannerText: "Honouring the Army, Navy and Air Force of Bangladesh",
    heroText:
      "Today the nation salutes its three services: the Army, the Navy and the Air Force.",
    greeting: "Warm wishes on Armed Forces Day",
    body:
      "Armed Forces Day commemorates 21 November 1971, when Bangladesh's forces on land, at sea and in the air launched a joint offensive during the Liberation War. We salute every man and woman who wears the uniform and stands ready, day and night, in the service of the nation.",
  },
  {
    id: "bgb",
    month: 12,
    day: 20,
    dateLabel: "20 December",
    name: "Border Guard Bangladesh Day",
    tone: "celebration",
    panel: "#9b1f28",
    bands: ["#5c1219"],
    bannerText: "Honouring Border Guard Bangladesh, sentinels of our frontiers",
    heroText:
      "Today we salute Border Guard Bangladesh, the sentinels along our frontiers.",
    greeting: "Warm wishes on BGB Day",
    body:
      "Border Guard Bangladesh stands watch along the country's land borders in every season and terrain. On this day we salute the border guards for their vigilance, discipline and sacrifice.",
  },
];

export type ObservanceState = {
  observance: Observance;
  demo: boolean;
  key: string;
};

export function dhakaToday(now: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(now);
  const get = (t: string) =>
    Number(parts.find((p) => p.type === t)?.value);
  return { year: get("year"), month: get("month"), day: get("day") };
}

export function resolveObservance(
  now: Date,
  demoId: string | null
): ObservanceState | null {
  if (demoId && demoId !== "off") {
    const d = OBSERVANCES.find((o) => o.id === demoId);
    if (d) return { observance: d, demo: true, key: `demo:${d.id}` };
  }
  const { year, month, day } = dhakaToday(now);
  const o = OBSERVANCES.find((x) => x.month === month && x.day === day);
  return o ? { observance: o, demo: false, key: `${o.id}:${year}` } : null;
}