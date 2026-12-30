import { catFlat, catVilla, catPlot, catCommercial } from "../assets/images";

const categories = [
  {
    id: 1,
    icon: "flat",
    category: "Flats",
    slug: "flat",
    details: "Apartments and penthouses with community amenities and city conveniences.",
    image: catFlat,
    count: "1,240+ listings",
  },
  {
    id: 2,
    icon: "villa",
    category: "Villas",
    slug: "villa",
    details: "Private homes, farmhouses and gated villas for spacious living.",
    image: catVilla,
    count: "380+ listings",
  },
  {
    id: 3,
    icon: "plot",
    category: "Plots",
    slug: "plot",
    details: "Residential and commercial land parcels ready for your next chapter.",
    image: catPlot,
    count: "210+ listings",
  },
  {
    id: 4,
    icon: "commercial",
    category: "Commercial",
    slug: "commercial",
    details: "Offices, retail spaces and investment-ready commercial floors.",
    image: catCommercial,
    count: "150+ listings",
  },
];

export default categories;
