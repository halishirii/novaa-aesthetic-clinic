export function filterServicesByCategory(services, categoryId) {
  if (!categoryId || categoryId === "all") {
    return services;
  }
  return services.filter((item) => item.category === categoryId);
}
