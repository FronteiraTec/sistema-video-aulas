import {
  LuLayers,
  LuCodeXml,
  LuSearch,
  LuPlay,
  LuCamera,
  LuPenTool,
  LuBriefcase,
  LuChartColumn,
  LuBookOpen,
  LuFileText,
  LuFigma,
  LuFileArchive,
  LuLink,
  LuImage,
  LuCode,
  LuUsers,
  LuClock,
  LuStar,
  LuAward,
  LuMessageCircle,
  LuFlame,
  LuTrophy,
  LuGraduationCap,
  LuCircleCheck,
} from 'react-icons/lu'

/** Ícone de cada categoria de curso (chave vinda de categories.json). */
export const categoryIcons = {
  layout: LuLayers,
  code: LuCodeXml,
  search: LuSearch,
  play: LuPlay,
  camera: LuCamera,
  pen: LuPenTool,
  briefcase: LuBriefcase,
  chart: LuChartColumn,
}

export const getCategoryIcon = (key) => categoryIcons[key] ?? LuBookOpen

/** Ícone e rótulo de cada tipo de anexo de aula. */
export const attachmentTypes = {
  pdf: { icon: LuFileText, label: 'PDF', color: '#DC4C4C' },
  figma: { icon: LuFigma, label: 'Figma', color: '#A855F7' },
  zip: { icon: LuFileArchive, label: 'Arquivo', color: '#D98A0B' },
  code: { icon: LuCode, label: 'Código', color: '#0EA5E9' },
  link: { icon: LuLink, label: 'Link', color: '#0E9F6E' },
  image: { icon: LuImage, label: 'Imagem', color: '#EC4899' },
}

export const getAttachmentType = (type) => attachmentTypes[type] ?? attachmentTypes.link

/** Ícones usados nos cartões de estatística. */
export const statIcons = {
  users: LuUsers,
  book: LuBookOpen,
  clock: LuClock,
  star: LuStar,
  award: LuAward,
  message: LuMessageCircle,
  flame: LuFlame,
  trophy: LuTrophy,
  graduation: LuGraduationCap,
  check: LuCircleCheck,
}

export const getStatIcon = (key) => statIcons[key] ?? LuChartColumn
