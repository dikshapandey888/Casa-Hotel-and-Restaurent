/* ===== EDIT HOTEL DETAILS HERE ===== */
export const CONFIG={
  phoneNumber:import.meta.env.VITE_WHATSAPP_NUMBER||"918090071777", /* WhatsApp: 91 + 10 digits, no + or spaces */
  phones:["8090071777","8303380046"],
  instagram:"https://www.instagram.com/casahotelofficial/",
  /* Leave empty ("") and the item is hidden from the site. Fill in when confirmed. */
  email:"",
  pin:"",
  hours:"",
  /* Map: paste the hotel's exact Google Maps share link here for a precise pin */
  mapsQuery:"CASA Hotel & Restaurant Nawabganj Unnao Kanpur Lucknow Road",
  mapsLink:"",
  /* Real guest reviews only: [{quote:"...", name:"..."}]. While empty, an invitation to share feedback is shown. */
  testimonials:[],
  messages:{
    room:"Hello CASA Hotel & Restaurant! I would like to make a booking enquiry.\n\nName:\nCheck-in Date:\nCheck-out Date:\nNumber of Guests:\n\nPlease share availability and booking details.",
    table:"Hello CASA Hotel & Restaurant! I would like to reserve a table.\n\nName:\nDate:\nTime:\nNumber of Guests:\n\nPlease confirm availability.",
    event:"Hello CASA Hotel & Restaurant! I would like to enquire about a celebration or gathering.\n\nName:\nDate:\nNumber of Guests:\n\nPlease share what is possible.",
    feedback:"Hello CASA Hotel & Restaurant! I would like to share my feedback about my visit.",
    general:"Hello, I would like to make an enquiry."
  }
};
