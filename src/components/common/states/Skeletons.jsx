import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Skeleton from '@mui/material/Skeleton'
import { Surface } from '../Surface'

/** Esqueleto de um card de curso, com as mesmas proporções do card real. */
export function CourseCardSkeleton() {
  return (
    <Surface padding={0} sx={{ overflow: 'hidden' }}>
      <Skeleton variant="rectangular" sx={{ aspectRatio: '16 / 10', borderRadius: 0 }} />
      <Box sx={{ p: 2.5 }}>
        <Skeleton width="35%" height={18} />
        <Skeleton width="90%" height={26} sx={{ mt: 1 }} />
        <Skeleton width="70%" height={26} />
        <Skeleton width="100%" height={16} sx={{ mt: 1.5 }} />
        <Skeleton width="80%" height={16} />
        <Stack
          direction="row"
          spacing={1}
          sx={{
            alignItems: "center",
            mt: 2.5
          }}>
          <Skeleton variant="circular" width={28} height={28} />
          <Skeleton width="45%" height={16} />
        </Stack>
      </Box>
    </Surface>
  );
}

export function CourseGridSkeleton({ count = 6 }) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 3,
        gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
      }}
    >
      {Array.from({ length: count }, (_, index) => (
        <CourseCardSkeleton key={index} />
      ))}
    </Box>
  )
}

export function ListSkeleton({ count = 5, height = 76 }) {
  return (
    <Stack spacing={1.5}>
      {Array.from({ length: count }, (_, index) => (
        <Skeleton key={index} variant="rounded" height={height} />
      ))}
    </Stack>
  )
}

export function CommentSkeleton({ count = 3 }) {
  return (
    <Stack spacing={3}>
      {Array.from({ length: count }, (_, index) => (
        <Stack key={index} direction="row" spacing={2}>
          <Skeleton variant="circular" width={38} height={38} sx={{ flexShrink: 0 }} />
          <Box sx={{ flex: 1 }}>
            <Skeleton width="30%" height={18} />
            <Skeleton width="100%" height={16} sx={{ mt: 1 }} />
            <Skeleton width="85%" height={16} />
          </Box>
        </Stack>
      ))}
    </Stack>
  )
}

export function StatCardSkeleton({ count = 4 }) {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 2.5,
        gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: `repeat(${count}, 1fr)` },
      }}
    >
      {Array.from({ length: count }, (_, index) => (
        <Skeleton key={index} variant="rounded" height={116} />
      ))}
    </Box>
  )
}
