import { Link } from "react-router-dom";

export const FooterLinks = () => {
  const footerSections = [
    {
      title: "Shop",
      links: [
        { name: "All Equipment", href: "/products" },
        { name: "New Arrivals", href: "/new" },
        { name: "Sale", href: "/sale" },
        { name: "Pro Series", href: "/pro" },
        { name: "Gift Cards", href: "/gift-cards" },
      ],
    },
    {
      title: "Support",
      links: [
        { name: "Contact Us", href: "/contact" },
        { name: "Equipment Guide", href: "/equipment-guide" },
        { name: "Shipping & Returns", href: "/shipping" },
        { name: "Warranty", href: "/warranty" },
        { name: "FAQ", href: "/faq" },
      ],
    },
    {
      title: "Company",
      links: [
        { name: "About Us", href: "/about" },
        { name: "Careers", href: "/careers" },
        { name: "Athletes", href: "/athletes" },
        { name: "Sustainability", href: "/sustainability" },
        { name: "Press", href: "/press" },
      ],
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {footerSections.map((section) => (
        <div key={section.title}>
          <h3 className="font-bold mb-4 text-white text-lg">
            {section.title}
          </h3>
          <ul className="space-y-3">
            {section.links.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.href}
                  className="text-gray-300  hover:text-red-400 transition-colors duration-200 text-sm font-medium"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};
