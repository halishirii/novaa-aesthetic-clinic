export function buildWhatsAppUrl(phone, payload) {
  const cleanPhone = String(phone || "").replace(/[^0-9]/g, "");
  const lines = [
    "سلام، درخواست مشاوره از سایت کلینیک زیبایی استارفیس دارم:",
    payload.name ? `• نام و نام خانوادگی: ${payload.name}` : null,
    payload.phone ? `• شماره تماس: ${payload.phone}` : null,
    payload.service ? `• خدمت موردنظر: ${payload.service}` : null,
    payload.doctor ? `• پزشک مدنظر: ${payload.doctor}` : null,
    payload.preferredTime ? `• بازه زمانی ترجیحی: ${payload.preferredTime}` : null,
    payload.notes ? `• توضیحات: ${payload.notes}` : null
  ].filter(Boolean);

  const text = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${cleanPhone}?text=${text}`;
}
