export const formatDate = (dateString: string): string => {
  return new Date(dateString)
    .toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
    .replace(/(\d+),/, (_, day) => {
      const suffix =
        ['th', 'st', 'nd', 'rd'][
          day % 100 > 10 && day % 100 < 14 ? 0 : day % 10
        ] || 'th'
      return `${day}${suffix},`
    })
}
