/* ====================== Demo Product Data ====================== */

const PRODUCTS = [
  // Electronics
  {
    id: "1",
    name: "Wireless Headphones",
    price: 89.99,
    rating: 4.5,
    category: "Electronics",
    image:
      "https://plus.unsplash.com/premium_photo-1679513691474-73102089c117?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8d2lyZWxlc3MlMjBoZWFkcGhvbmVzfGVufDB8fDB8fHww",
  },
  {
    id: "2",
    name: "Smartwatch Pro",
    price: 129.5,
    rating: 4.4,
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1617043983671-adaadcaa2460?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDN8fHxlbnwwfHx8fHw%3D",
  },
  {
    id: "3",
    name: "Bluetooth Speaker",
    price: 59.9,
    rating: 4.6,
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1582978571763-2d039e56f0c3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Qmx1ZXRvb3RoJTIwU3BlYWtlcnxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    id: "4",
    name: "Gaming Mouse",
    price: 39.0,
    rating: 4.7,
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1629429408708-3a59f51979c5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fEdhbWluZyUyME1vdXNlfGVufDB8fDB8fHww",
  },
  {
    id: "5",
    name: "Mechanical Keyboard",
    price: 79.0,
    rating: 4.8,
    category: "Electronics",
    image:
      "https://plus.unsplash.com/premium_photo-1725075085043-79932bdbcde6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDJ8fHxlbnwwfHx8fHw%3D",
  },
  {
    id: "6",
    name: "4K Monitor",
    price: 249.99,
    rating: 4.5,
    category: "Electronics",
    image:
      "https://plus.unsplash.com/premium_photo-1661772177355-274977c3a262?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzV8fDRrJTIwbW9uaXRvcnxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    id: "31",
    name: "Portable Charger",
    price: 45.0,
    rating: 4.5,
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1736516434209-51ece1006788?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHBvcnRhYmxlJTIwY2hhcmdlcnxlbnwwfDB8MHx8fDA%3D",
  },
  {
    id: "32",
    name: "VR Headset",
    price: 199.0,
    rating: 4.6,
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1576633587382-13ddf37b1fc1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8dnIlMjBoZWFkc2V0fGVufDB8MHwwfHx8MA%3D%3D",
  },
  {
    id: "43",
    name: "Smart TV",
    price: 499.0,
    rating: 4.7,
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1615986200762-a1ed9610d3b1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHNtYXJ0JTIwdHZ8ZW58MHwwfDB8fHww",
  },

  // Fashion
  {
    id: "7",
    name: "Denim Jacket",
    price: 59.99,
    rating: 4.3,
    category: "Fashion",
    image:
      "https://images.unsplash.com/photo-1537465978529-d23b17165b3b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8ZGVuaW0lMjBqYWNrZXR8ZW58MHx8MHx8fDA%3D",
  },
  {
    id: "8",
    name: "Sneakers",
    price: 89.99,
    rating: 4.7,
    category: "Fashion",
    image:
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzh8fHNuZWFrZXJzfGVufDB8fDB8fHww",
  },
  {
    id: "9",
    name: "Leather Handbag",
    price: 120.0,
    rating: 4.6,
    category: "Fashion",
    image:
      "https://images.unsplash.com/photo-1691480250099-a63081ecfcb8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzN8fGxlYXRoZXIlMjBoYW5kYmFnfGVufDB8fDB8fHww",
  },
  {
    id: "10",
    name: "Sunglasses",
    price: 49.0,
    rating: 4.4,
    category: "Fashion",
    image:
      "https://plus.unsplash.com/premium_photo-1755752692284-b2d8164901f4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzV8fHN1bmdsYXNzZXMlMjB3aXRoJTIwd2hpdGUlMjBiYWNrZ3JvdW5kfGVufDB8fDB8fHww",
  },
  {
    id: "11",
    name: "Casual T-Shirt",
    price: 19.99,
    rating: 4.2,
    category: "Fashion",
    image:
      "https://images.unsplash.com/photo-1746216845602-336ad3a744f7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y2FzdWFsJTIwVCUyMHNoaXJ0fGVufDB8MHwwfHx8MA%3D%3D",
  },
  {
    id: "12",
    name: "Wool Scarf",
    price: 25.0,
    rating: 4.1,
    category: "Fashion",
    image:
      "https://plus.unsplash.com/premium_photo-1697183203418-0a703d8f0187?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTY0fHx3b29sJTIwc2NhcmZ8ZW58MHwwfDB8fHww",
  },
  {
    id: "33",
    name: "Leather Wallet",
    price: 30.0,
    rating: 4.4,
    category: "Fashion",
    image:
      "https://images.unsplash.com/photo-1676276550352-9a08a1cdf962?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGxlYXRoZXIlMjB3YWxsZXR8ZW58MHwwfDB8fHww",
  },
  {
    id: "34",
    name: "Formal Blazer",
    price: 89.0,
    rating: 4.3,
    category: "Fashion",
    image:
      "https://images.unsplash.com/photo-1515736076039-a3ca66043b27?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Zm9ybWFsJTIwYmxhemVyfGVufDB8MHwwfHx8MA%3D%3D",
  },

  // Home & Living
  {
    id: "13",
    name: "Desk Lamp",
    price: 39.99,
    rating: 4.1,
    category: "Home",
    image:
      "https://plus.unsplash.com/premium_photo-1681412205156-bb506a4ea970?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjd8fGRlc2slMjBsYW1wfGVufDB8MHwwfHx8MA%3D%3D",
  },
  {
    id: "14",
    name: "Ceramic Vase",
    price: 29.99,
    rating: 4.3,
    category: "Home",
    image:
      "https://images.unsplash.com/photo-1721109890030-00faaa68981f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTh8fGNlcmFtaWMlMjB2YXNlfGVufDB8MHwwfHx8MA%3D%3D",
  },
  {
    id: "15",
    name: "Wall Clock",
    price: 45.0,
    rating: 4.5,
    category: "Home",
    image:
      "https://images.unsplash.com/photo-1730000850153-5d404b36b859?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzN8fHdhbGwlMjBoYW5naW5nJTIwY2xvY2t8ZW58MHwwfDB8fHww",
  },
  {
    id: "16",
    name: "Throw Blanket",
    price: 34.0,
    rating: 4.2,
    category: "Home",
    image:
      "https://images.unsplash.com/photo-1639109743189-91a3ec8b0437?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8dGhyb3clMjBibGFua2V0fGVufDB8MHwwfHx8MA%3D%3D",
  },
  {
    id: "17",
    name: "Floor Plant",
    price: 69.0,
    rating: 4.7,
    category: "Home",
    image:
      "https://plus.unsplash.com/premium_photo-1668416114981-1d6cd2acbc7d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzJ8fGZsb29yJTIwcGxhbnR8ZW58MHwwfDB8fHww",
  },
  {
    id: "35",
    name: "Floor Lamp",
    price: 42.0,
    rating: 4.2,
    category: "Home",
    image:
      "https://images.unsplash.com/photo-1746076782647-c29780073cc9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjV8fGZsb29yJTIwbGFtcHxlbnwwfDB8MHx8fDA%3D",
  },
  {
    id: "36",
    name: "Dining Chair",
    price: 120.0,
    rating: 4.5,
    category: "Home",
    image:
      "https://images.unsplash.com/photo-1602872030490-4a484a7b3ba6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZGluaW5nJTIwY2hhaXJ8ZW58MHwwfDB8fHww",
  },
  {
    id: "44",
    name: "Electric Kettle",
    price: 35.0,
    rating: 4.5,
    category: "Home",
    image:
      "https://images.unsplash.com/photo-1738520420652-0c47cea3922b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZWxlY3RyaWMlMjBrZXR0bGV8ZW58MHwwfDB8fHww",
  },
  {
    id: "45",
    name: "Office Desk",
    price: 220.0,
    rating: 4.6,
    category: "Home",
    image:
      "https://plus.unsplash.com/premium_photo-1671247953201-2fdc17af6692?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG9mZmljZSUyMGRlc2t8ZW58MHwwfDB8fHww",
  },

  // Sports
  {
    id: "18",
    name: "Yoga Mat",
    price: 29.99,
    rating: 4.5,
    category: "Sports",
    image:
      "https://plus.unsplash.com/premium_photo-1723759271930-3514bb76abb4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDJ8fHxlbnwwfHx8fHw%3D",
  },
  {
    id: "19",
    name: "Dumbbell Set",
    price: 79.0,
    rating: 4.6,
    category: "Sports",
    image:
      "https://plus.unsplash.com/premium_photo-1664536967979-7d72564bfe57?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDh8fHxlbnwwfHx8fHw%3D",
  },
  {
    id: "20",
    name: "Running Shoes",
    price: 99.0,
    rating: 4.8,
    category: "Sports",
    image:
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cnVubmluZyUyMHNob2VzfGVufDB8MHwwfHx8MA%3D%3D",
  },
  {
    id: "21",
    name: "Water Bottle",
    price: 15.0,
    rating: 4.2,
    category: "Sports",
    image:
      "https://images.unsplash.com/photo-1623684437610-e47cfb685eb7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHdhdGVyJTIwYm90dGxlfGVufDB8MHwwfHx8MA%3D%3D",
  },
  {
    id: "22",
    name: "Tennis Racket",
    price: 129.0,
    rating: 4.6,
    category: "Sports",
    image:
      "https://images.unsplash.com/photo-1599236755629-17aff66ccda0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHRlbm5pcyUyMHJhY2tldHxlbnwwfDB8MHx8fDA%3Ds",
  },
  {
    id: "37",
    name: "Basketball",
    price: 29.0,
    rating: 4.7,
    category: "Sports",
    image:
      "https://plus.unsplash.com/premium_photo-1671634085198-bbfd1c2a0fef?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGJhc2tldCUyMGJhbGx8ZW58MHwwfDB8fHww",
  },
  {
    id: "38",
    name: "Camping Tent",
    price: 150.0,
    rating: 4.6,
    category: "Sports",
    image:
      "https://images.unsplash.com/photo-1698521660341-2392b5639034?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjZ8fGNhbXBpbmclMjB0ZW50fGVufDB8MHwwfHx8MA%3D%3D",
  },
  {
    id: "46",
    name: "Soccer Ball",
    price: 25.0,
    rating: 4.4,
    category: "Sports",
    image:
      "https://images.unsplash.com/photo-1524015368236-bbf6f72545b6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHNvY2NlciUyMGJsbHxlbnwwfDB8MHx8fDA%3D",
  },
  {
    id: "47",
    name: "Golf Club Set",
    price: 350.0,
    rating: 4.6,
    category: "Sports",
    image:
      "https://images.unsplash.com/photo-1675106643681-da7ad12e926f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Z29sZiUyMGNsdWIlMjBraXR8ZW58MHwwfDB8fHww",
  },

  // Books
  {
    id: "23",
    name: "Mystery Novel",
    price: 14.99,
    rating: 4.4,
    category: "Books",
    image:
      "https://images.unsplash.com/photo-1605515531867-a394b2838594?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fG15c3RlcnklMjBub3ZlbHxlbnwwfDB8MHx8fDA%3D",
  },
  {
    id: "24",
    name: "Science Textbook",
    price: 49.99,
    rating: 4.7,
    category: "Books",
    image:
      "https://images.unsplash.com/photo-1725869973689-425c74f79a48?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8c2NpZW5jZSUyMHRleHRib29rfGVufDB8MHwwfHx8MA%3D%3D",
  },
  {
    id: "25",
    name: "Cookbook",
    price: 24.0,
    rating: 4.5,
    category: "Books",
    image:
      "https://images.unsplash.com/photo-1627907228175-2bf846a303b4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGNvb2tib29rfGVufDB8MHwwfHx8MA%3D%3D",
  },
  {
    id: "26",
    name: "Travel Guide",
    price: 19.99,
    rating: 4.3,
    category: "Books",
    image:
      "https://images.unsplash.com/photo-1604960592283-273ed4fb71f4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8dHJhdmVsJTIwZ3VpZGVib29rfGVufDB8MHwwfHx8MA%3D%3D",
  },
  {
    id: "39",
    name: "Notebook Journal",
    price: 12.0,
    rating: 4.3,
    category: "Books",
    image:
      "https://images.unsplash.com/photo-1672928386554-c48b7bba5268?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTF8fG5vdGVib29rJTIwam91cm5hbHxlbnwwfDB8MHx8fDA%3D",
  },
  {
    id: "40",
    name: "Children's Storybook",
    price: 18.0,
    rating: 4.5,
    category: "Books",
    image:
      "https://images.unsplash.com/photo-1705660800046-2113f479369a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Y2hpbGRyZW4lMjBzdG9yeWJvb2t8ZW58MHwwfDB8fHww",
  },
  {
    id: "48",
    name: "Romance Novel",
    price: 15.0,
    rating: 4.2,
    category: "Books",
    image:
      "https://images.unsplash.com/photo-1614179183542-60474b7bf0ea?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDY0fHx8ZW58MHx8fHx8",
  },
  {
    id: "49",
    name: "Self-Help Guide",
    price: 20.0,
    rating: 4.5,
    category: "Books",
    image:
      "https://images.unsplash.com/photo-1613926161474-fcc7a939e051?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8c2VsZiUyMGhlbHAlMjBib29rfGVufDB8MHwwfHx8MA%3D%3D",
  },

  // Beauty
  {
    id: "27",
    name: "Perfume",
    price: 65.0,
    rating: 4.6,
    category: "Beauty",
    image:
      "https://images.unsplash.com/photo-1544468266-6a8948003cd7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTF8fHBlcmZ1bWV8ZW58MHwwfDB8fHww",
  },
  {
    id: "28",
    name: "Face Cream",
    price: 29.0,
    rating: 4.4,
    category: "Beauty",
    image:
      "https://images.unsplash.com/photo-1667242003558-e42942d2b911?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8ZmFjZSUyMGNyZWFtfGVufDB8MHwwfHx8MA%3D%3D",
  },
  {
    id: "29",
    name: "Lipstick Set",
    price: 35.0,
    rating: 4.3,
    category: "Beauty",
    image:
      "https://plus.unsplash.com/premium_photo-1677350811721-4ff958ef5588?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE2fHx8ZW58MHx8fHx8",
  },
  {
    id: "30",
    name: "Makeup Brush Kit",
    price: 40.0,
    rating: 4.5,
    category: "Beauty",
    image:
      "https://images.unsplash.com/photo-1667369039699-f30c4b863e51?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDQzfHx8ZW58MHx8fHx8",
  },
  {
    id: "41",
    name: "Shampoo Set",
    price: 22.0,
    rating: 4.4,
    category: "Beauty",
    image:
      "https://images.unsplash.com/photo-1633793566189-8e9fe6f817fc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDZ8fHNoYW1wb28lMjBzZXR8ZW58MHwwfDB8fHww",
  },
  {
    id: "42",
    name: "Hair Dryer",
    price: 55.0,
    rating: 4.6,
    category: "Beauty",
    image:
      "https://images.unsplash.com/photo-1620331317312-74b88bf40907?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aGFpciUyMGRyeWVyfGVufDB8MHwwfHx8MA%3D%3D",
  },
  {
    id: "50",
    name: "Nail Polish Kit",
    price: 28.0,
    rating: 4.3,
    category: "Beauty",
    image:
      "https://images.unsplash.com/photo-1667242196594-9f7229736796?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fG5haWwlMjBwb2xpc2glMjBib3R0bGV8ZW58MHwwfDB8fHww",
  },
];

const CART_KEY = "perform_cart";

// Utilities
const $ = (sel, el = document) => el.querySelector(sel);
const fmt = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

// Cart
function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY)) || [];
}
function saveCart(c) {
  localStorage.setItem(CART_KEY, JSON.stringify(c));
}
function cartCount() {
  return getCart().reduce((a, b) => a + b.qty, 0);
}
function updateCartBadge() {
  const el = $("#cart-count");
  if (el) el.textContent = cartCount();
}
function addToCart(id, qty = 1) {
  const cart = getCart();
  const idx = cart.findIndex((i) => i.id === id);
  if (idx >= 0) {
    cart[idx].qty += qty;
  } else {
    cart.push({ id, qty });
  }
  saveCart(cart);
  updateCartBadge();
}

// Nav active link
function highlightNav() {
  const page = document.body.dataset.page;
  document.querySelectorAll(".main-nav a").forEach((a) => {
    if (a.getAttribute("href").includes(page)) a.classList.add("active");
  });
}

// Render featured products
function renderFeatured() {
  const wrap = $("#featured-list");
  if (!wrap) return;
  PRODUCTS.forEach((p) => {
    wrap.insertAdjacentHTML(
      "beforeend",
      `
      <div class="card">
        <img src="${p.image}" alt="${p.name}">
        <div class="title">${p.name}</div>
        <div class="rating">★ ${p.rating}</div>
        <div class="price">${fmt.format(p.price)}</div>
        <button class="btn" onclick="addToCart('${p.id}')">Add to Cart</button>
      </div>
    `
    );
  });
}

// Init
document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
  highlightNav();

  if (document.querySelector("#featured-list")) renderFeatured();
  if (document.querySelector("#products-grid")) initProducts();
  if (document.querySelector("#pdp")) initPDP();
  if (document.querySelector("#cart-table")) initCart();
  if (document.querySelector("#contact-form")) initContact();
});

/* ====================== Products Page ====================== */
function initProducts() {
  const grid = document.querySelector("#products-grid");
  const search = document.querySelector("#search");
  const cat = document.querySelector("#category");
  const sort = document.querySelector("#sort");

  if (!grid) return; // not on products page

  // fill categories
  const cats = [...new Set(PRODUCTS.map((p) => p.category))];
  cats.forEach((c) => {
    cat.insertAdjacentHTML("beforeend", `<option value="${c}">${c}</option>`);
  });

  function apply() {
    let q = (search.value || "").toLowerCase();
    const c = cat.value;
    const s = sort.value;

    let filtered = PRODUCTS.filter(
      (p) =>
        (!c || p.category === c) &&
        (p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q))
    );

    if (s === "price-asc") filtered.sort((a, b) => a.price - b.price);
    if (s === "price-desc") filtered.sort((a, b) => b.price - a.price);
    if (s === "name") filtered.sort((a, b) => a.name.localeCompare(b.name));
    if (s === "rating") filtered.sort((a, b) => b.rating - a.rating);

    grid.innerHTML = "";
    filtered.forEach((p) => {
      grid.insertAdjacentHTML(
        "beforeend",
        `
  <div class="card">
    <img src="${p.image}" alt="${p.name}">
    <div class="title">${p.name}</div>
    <div class="rating">★ ${p.rating}</div>
    <div class="price">${fmt.format(p.price)}</div>
    <a class="btn" href="product.html?id=${p.id}">View Details</a>
    <button class="btn" onclick="addToCart('${p.id}')">Add to Cart</button>
  </div>
`
      );
    });
  }

  [search, cat, sort].forEach((el) => el.addEventListener("input", apply));
  apply();
}

/* ====================== Product Detail Page ====================== */
function initPDP() {
  const wrap = document.querySelector("#pdp");
  if (!wrap) return; // not on product page

  const params = new URLSearchParams(location.search);
  const id = params.get("id");
  const p = PRODUCTS.find((x) => x.id === id);

  if (!p) {
    wrap.innerHTML = `<p>Product not found. <a href="products.html">Back to products</a></p>`;
    return;
  }

  wrap.innerHTML = `
    <div class="media">
      <img src="${p.image}" alt="${p.name}">
    </div>
    <div class="details">
      <h1>${p.name}</h1>
      <div class="rating">★ ${p.rating}</div>
      <div class="price">${fmt.format(p.price)}</div>
      <p>${p.category}</p>
      <p>${p.description || "High quality product."}</p>
      <div>
        <label>Qty: <input id="qty" type="number" min="1" value="1"></label>
        <button id="add" class="btn">Add to Cart</button>
      </div>
    </div>
  `;

  const qty = document.querySelector("#qty");
  document.querySelector("#add").addEventListener("click", () => {
    addToCart(p.id, parseInt(qty.value) || 1);
  });

  // Related products
  const rel = document.querySelector("#related");
  const related = PRODUCTS.filter(
    (x) => x.id !== p.id && x.category === p.category
  ).slice(0, 3);
  related.forEach((r) => {
    rel.insertAdjacentHTML(
      "beforeend",
      `
      <div class="card">
        <img src="${r.image}" alt="${r.name}">
        <div class="title">${r.name}</div>
        <div class="rating">★ ${r.rating}</div>
        <div class="price">${fmt.format(r.price)}</div>
        <a class="btn" href="product.html?id=${r.id}">View</a>
      </div>
    `
    );
  });
}

/* ====================== Cart Page ====================== */
function initCart() {
  const table = document.querySelector("#cart-table tbody");
  const summary = document.querySelector("#cart-summary");
  const empty = document.querySelector("#empty-cart");

  if (!table) return; // not on cart page

  function render() {
    const cart = getCart();
    table.innerHTML = "";

    if (cart.length === 0) {
      if (empty) empty.style.display = "block";
      table.closest("table").style.display = "none";
      summary.style.display = "none";
      return;
    } else {
      if (empty) empty.style.display = "none";
      table.closest("table").style.display = "table";
      summary.style.display = "block";
    }

    let total = 0;
    cart.forEach((item) => {
      const p = PRODUCTS.find((x) => x.id === item.id);
      if (!p) return;
      const line = p.price * item.qty;
      total += line;

      table.insertAdjacentHTML(
        "beforeend",
        `
        <tr>
          <td>
            <img src="${p.image}" alt="${p.name}">
            ${p.name}
          </td>

          <td>
            <input type="number" min="1" value="${item.qty}" data-id="${
          p.id
        }" class="qty">
          </td>
          <td>${fmt.format(p.price)}</td>
          <td class = "line-total">${fmt.format(line)}</td>
          <td><button data-id="${
            p.id
          }" class="remove"><i class="fa-regular fa-rectangle-xmark"></i></button></td>
        </tr>
      `
      );
    });

    summary.innerHTML = `
    <div class="total">
      <h2>Total</h2>
      <p class="total-price"><strong>${fmt.format(total)}</strong></p>
      <button id="checkout-btn" class="btn">Checkout</button>
      </div>
    `;

    // qty change
    table.querySelectorAll(".qty").forEach((input) => {
      input.addEventListener("change", (e) => {
        const id = e.target.dataset.id;
        const qty = parseInt(e.target.value) || 1;
        const cart = getCart();
        const idx = cart.findIndex((i) => i.id === id);
        if (idx >= 0) {
          cart[idx].qty = qty;
          saveCart(cart);
        }
        render();
        updateCartBadge();
      });
    });

    // remove
    table.querySelectorAll(".remove").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const id = e.target.dataset.id;
        let cart = getCart().filter((i) => i.id !== id);
        saveCart(cart);
        render();
        updateCartBadge();
      });
    });

    //checkout
    const checkoutBtn = document.querySelector("#checkout-btn");
    if (checkoutBtn) {
      checkoutBtn.addEventListener("click", () => {
        if (confirm("Proceed to checkout?")) {
          saveCart([]);
          render();
          updateCartBadge();
          alert("Thank you for your purchase!");
        }
      });
    }
  }

  render();
}

/* ====================== Contact Form Page ====================== */
function initContact() {
  const form = document.querySelector("#contact-form");
  const status = document.querySelector("#form-status");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const msg = document.querySelector("#message").value.trim();

    if (!name || !email || !msg) {
      status.textContent = "Please fill in all fields.";
      status.style.color = "red";
      return;
    }

    alert("Thank you! Your message has been sent.");
    form.reset();
  });
}
