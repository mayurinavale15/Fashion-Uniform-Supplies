export const buildContactLinks = (product) => {
  const businessWhatsApp = process.env.BUSINESS_WHATSAPP_NUMBER || "";
  const businessEmail = process.env.BUSINESS_EMAIL || "";
  const businessMobile = process.env.BUSINESS_MOBILE || "";

  const categoryName = product.category?.name || "";
  const priceText = `₹${product.price}`;

  const whatsappMessage =
    `Hello, I am interested in the following product:\n` +
    `Product: ${product.name}\n` +
    `Category: ${categoryName}\n` +
    `Price: ${priceText}\n` +
    `Please provide more details.`;

  const whatsappUrl = businessWhatsApp
    ? `https://wa.me/${businessWhatsApp}?text=${encodeURIComponent(whatsappMessage)}`
    : null;

  const emailSubject = `Inquiry for ${product.name}`;
  const emailBody =
    `Hello,\n\n` +
    `I am interested in the following product:\n` +
    `Product: ${product.name}\n` +
    `Category: ${categoryName}\n` +
    `Price: ${priceText}\n\n` +
    `Please provide more details regarding this product.\n\n` +
    `Thank you.`;

  const mailtoUrl = businessEmail
    ? `mailto:${businessEmail}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`
    : null;

  const telUrl = businessMobile ? `tel:${businessMobile}` : null;

  return { whatsappUrl, mailtoUrl, telUrl, mobile: businessMobile };
};