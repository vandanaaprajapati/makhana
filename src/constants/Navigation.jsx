import { 
  FaHome, FaLeaf, FaInfoCircle, FaBoxOpen, 
  FaCogs, FaPhoneAlt, FaSeedling, FaFlask, FaGlobeAmericas 
} from "react-icons/fa"

export const NAV_LINKS = [
  { to: "/", label: "Home", display: "HOME", icon: FaHome },
  { to: "/about", label: "About", display: "ABOUT US", icon: FaInfoCircle },
  { to: "/Makhana-Legacy", label: "Legacy", display: "MAKHANA LEGACY", icon: FaSeedling },
  { 
    label: "Farm to Fork", 
    display: "FARM TO FORK", 
    icon: FaLeaf, 
    isDropdown: true,
    subLinks: [
      { to: "/cultivation", label: "Cultivation", display: "Cultivation" },
      { to: "/Processing", label: "Processing", display: "Process" },
      { to: "/sustainability", label: "Sustainability", display: "Sustainability" },
    ]
  },
  { to: "/products", label: "Products", display: "PRODUCT LINE", icon: FaBoxOpen },
  { to: "/contact", label: "Contact", display: "CONTACT US", icon: FaPhoneAlt },
]