// Placeholder content. Later this can come from an API / CMS; the shape stays the same.
export type CarKind = "vintage" | "classic" | "taxi"

export type Era = {
  id: string
  // photo = tilted polaroid · map = plain framed image (text sits before it) · marker = the sign between eras
  kind: "photo" | "map" | "marker"
  year: string // "1937", or "1937 – 1950" on the marker sign
  title: string
  text: string
  car: CarKind
  img?: string // "/history/1937.jpg" once you have the photos
  mono?: boolean // black & white photo (the early eras)
  tilt?: number // polaroid rotation in degrees
}

export const HISTORY_INTRO = {
  title: "Lorem ipsum neque porro qui dolorem",
}

const HISTORY =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna."

export const ERAS: Era[] = [
  { id: "1937", kind: "photo", year: "1937", title: "Lorem ipsum", text: HISTORY, car: "vintage", mono: true, tilt: -3 },
  { id: "marker", kind: "marker", year: "1937 – 1950", title: "Lorem ipsum", text: "Neque porro", car: "classic" },
  { id: "1950", kind: "photo", year: "1950", title: "Lorem ipsum", text: HISTORY, car: "taxi", mono: true, tilt: 3 },
  { id: "1987", kind: "map", year: "1987", title: "Lorem ipsum", text: HISTORY, car: "taxi" },
  { id: "1998", kind: "photo", year: "1998", title: "Lorem ipsum", text: HISTORY, car: "taxi", tilt: -2 },
  { id: "2009", kind: "photo", year: "2009", title: "Lorem ipsum", text: HISTORY, car: "taxi", tilt: 3 },
  { id: "2023", kind: "photo", year: "2023", title: "Lorem ipsum", text: HISTORY, car: "taxi", tilt: -3 },
]
