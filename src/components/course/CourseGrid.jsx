import Box from '@mui/material/Box'
import { motion } from 'framer-motion'
import { CourseCard } from './CourseCard'
import { stagger } from '../../utils/motion'

/** Grade responsiva de cards de curso com entrada escalonada. */
export function CourseGrid({ courses = [], columns = { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }, showProgress = true }) {
  return (
    <Box
      component={motion.div}
      variants={stagger(0.06)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      sx={{ display: 'grid', gap: 3, gridTemplateColumns: columns, alignItems: 'stretch' }}
    >
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} showProgress={showProgress} />
      ))}
    </Box>
  )
}
