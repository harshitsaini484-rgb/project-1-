export const site = {
  name: "Own Bakery",
  tagline: "Wedding Cakes • Premium Setups • Customised Cakes",
  phone: "9876407528",
  phoneDisplay: "+91 98764 07528",
  whatsapp: "919876407528",
  instagram: "https://www.instagram.com/ownbakery_._/",
  email: "hello@ownbakery.in",
  address: {
    line1: "3B, Ananta Lifestyle, Airport Road",
    line2: "Zirakpur, Punjab 140603",
    area: "Serving Chandigarh, Mohali, Panchkula & Zirakpur",
  },
  mapQuery: "Ananta Lifestyle, Airport Road, Zirakpur, Punjab",
  hours: [
    { day: "Monday – Friday", time: "10:00 AM – 9:00 PM" },
    { day: "Saturday", time: "9:00 AM – 10:00 PM" },
    { day: "Sunday", time: "9:00 AM – 10:00 PM" },
  ],
}

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
}
