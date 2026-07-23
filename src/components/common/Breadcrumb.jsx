import Breadcrumbs from '@mui/material/Breadcrumbs'
import Typography from '@mui/material/Typography'
import Link from '@mui/material/Link'
import { Link as RouterLink } from 'react-router-dom'
import { LuChevronRight } from 'react-icons/lu'

/**
 * @param {{ label: string, to?: string }[]} items — o último item é o atual.
 */
export function Breadcrumb({ items = [], sx }) {
  return (
    <Breadcrumbs
      separator={<LuChevronRight size={13} />}
      aria-label="Trilha de navegação"
      sx={{
        mb: 2,
        '& .MuiBreadcrumbs-separator': { mx: 0.75, color: 'text.disabled' },
        '& .MuiBreadcrumbs-li': { minWidth: 0 },
        ...sx,
      }}
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1

        if (isLast || !item.to) {
          return (
            <Typography
              key={item.label}
              variant="body2"
              color={isLast ? 'text.primary' : 'text.secondary'}
              className="clamp-1"
              sx={{
                fontWeight: isLast ? 600 : 400,
                maxWidth: { xs: 180, sm: 360 }
              }}>
              {item.label}
            </Typography>
          );
        }

        return (
          <Link
            key={item.label}
            component={RouterLink}
            to={item.to}
            variant="body2"
            underline="none"
            sx={{
              color: "text.secondary",
              transition: 'color .18s ease',
              '&:hover': { color: 'text.primary' }
            }}>
            {item.label}
          </Link>
        );
      })}
    </Breadcrumbs>
  );
}
