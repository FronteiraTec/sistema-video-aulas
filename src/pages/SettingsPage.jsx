import { useState } from 'react'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Switch from '@mui/material/Switch'
import Divider from '@mui/material/Divider'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import Alert from '@mui/material/Alert'
import { alpha } from '@mui/material/styles'
import { motion } from 'framer-motion'
import { LuPalette, LuBell, LuGauge, LuTriangleAlert, LuRotateCcw } from 'react-icons/lu'

import { PageTransition } from '../components/common/PageTransition'
import { Breadcrumb } from '../components/common/Breadcrumb'
import { Surface } from '../components/common/Surface'
import { useColorMode } from '../contexts/ColorModeContext'
import { useProgress } from '../contexts/ProgressContext'
import { demoConfig } from '../services/api'
import { stagger, fadeUp } from '../utils/motion'

/** Seção de configurações com ícone, título e lista de opções. */
function SettingsSection({ icon: Icon, title, description, color, children }) {
  return (
    <Surface component={motion.section} variants={fadeUp}>
      <Stack
        direction="row"
        spacing={1.75}
        sx={{
          alignItems: "flex-start",
          mb: 3
        }}>
        <Box
          sx={(theme) => ({
            width: 38,
            height: 38,
            borderRadius: 2,
            flexShrink: 0,
            display: 'grid',
            placeItems: 'center',
            color: color ?? theme.palette.primary.main,
            bgcolor: alpha(color ?? theme.palette.primary.main, 0.12),
          })}
        >
          <Icon size={18} />
        </Box>

        <Box>
          <Typography variant="h5">{title}</Typography>
          {description && (
            <Typography
              variant="body2"
              sx={{
                color: "text.secondary",
                mt: 0.5
              }}>
              {description}
            </Typography>
          )}
        </Box>
      </Stack>
      {children}
    </Surface>
  );
}

/** Linha com rótulo à esquerda e controle à direita. */
function SettingRow({ label, description, control, divider = true }) {
  return (
    <>
      <Stack
        direction="row"
        spacing={2}
        sx={{
          alignItems: "center",
          py: 1.5
        }}>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography variant="body2" sx={{
            fontWeight: 600
          }}>
            {label}
          </Typography>
          {description && (
            <Typography
              variant="caption"
              sx={{
                color: "text.secondary",
                display: 'block',
                mt: 0.25
              }}>
              {description}
            </Typography>
          )}
        </Box>
        <Box sx={{ flexShrink: 0 }}>{control}</Box>
      </Stack>
      {divider && <Divider />}
    </>
  );
}

export default function SettingsPage() {
  const { mode, setMode } = useColorMode()
  const { resetCourse } = useProgress()

  const [demo, setDemo] = useState(demoConfig.get)
  const [notifications, setNotifications] = useState({
    replies: true,
    newCourses: true,
    weeklyDigest: false,
    marketing: false,
  })
  const [playback, setPlayback] = useState({ autoplay: true, captions: true, speed: '1' })

  const updateDemo = (partial) => setDemo(demoConfig.set(partial))

  return (
    <PageTransition maxWidth={860}>
      <Breadcrumb items={[{ label: 'Início', to: '/' }, { label: 'Configurações' }]} />
      <Box sx={{ mb: 4 }}>
        <Typography variant="h2">Configurações</Typography>
        <Typography
          variant="body1"
          sx={{
            color: "text.secondary",
            mt: 1
          }}>
          Preferências de aparência, notificações e reprodução. Tudo fica salvo apenas neste
          navegador.
        </Typography>
      </Box>
      <Stack component={motion.div} variants={stagger(0.07)} initial="hidden" animate="visible" spacing={3}>
        <SettingsSection icon={LuPalette} title="Aparência" description="Como a plataforma se apresenta para você.">
          <TextField
            select
            fullWidth
            size="small"
            label="Tema"
            value={mode}
            onChange={(event) => setMode(event.target.value)}
          >
            <MenuItem value="light">Claro</MenuItem>
            <MenuItem value="dark">Escuro</MenuItem>
          </TextField>
        </SettingsSection>

        <SettingsSection
          icon={LuBell}
          title="Notificações"
          description="Escolha o que merece te interromper."
          color="#0EA5E9"
        >
          <SettingRow
            label="Respostas aos meus comentários"
            description="Quando alguém responde você em uma aula ou no fórum."
            control={
              <Switch
                checked={notifications.replies}
                onChange={(event) => setNotifications((c) => ({ ...c, replies: event.target.checked }))}
              />
            }
          />
          <SettingRow
            label="Novos cursos e módulos"
            description="Avisamos quando um conteúdo novo é publicado."
            control={
              <Switch
                checked={notifications.newCourses}
                onChange={(event) => setNotifications((c) => ({ ...c, newCourses: event.target.checked }))}
              />
            }
          />
          <SettingRow
            label="Resumo semanal"
            description="Um e-mail toda segunda com o seu progresso."
            control={
              <Switch
                checked={notifications.weeklyDigest}
                onChange={(event) => setNotifications((c) => ({ ...c, weeklyDigest: event.target.checked }))}
              />
            }
          />
          <SettingRow
            label="Novidades e promoções"
            description="Comunicações ocasionais da escola."
            divider={false}
            control={
              <Switch
                checked={notifications.marketing}
                onChange={(event) => setNotifications((c) => ({ ...c, marketing: event.target.checked }))}
              />
            }
          />
        </SettingsSection>

        <SettingsSection
          icon={LuGauge}
          title="Reprodução"
          description="Comportamento padrão do player."
          color="#0E9F6E"
        >
          <SettingRow
            label="Reprodução automática"
            description="Inicia a próxima aula assim que a atual termina."
            control={
              <Switch
                checked={playback.autoplay}
                onChange={(event) => setPlayback((c) => ({ ...c, autoplay: event.target.checked }))}
              />
            }
          />
          <SettingRow
            label="Legendas ativadas"
            description="Exibe legendas sempre que disponíveis."
            control={
              <Switch
                checked={playback.captions}
                onChange={(event) => setPlayback((c) => ({ ...c, captions: event.target.checked }))}
              />
            }
          />
          <SettingRow
            label="Velocidade padrão"
            divider={false}
            control={
              <TextField
                select
                size="small"
                value={playback.speed}
                onChange={(event) => setPlayback((c) => ({ ...c, speed: event.target.value }))}
                sx={{ minWidth: 96 }}
              >
                {['0.75', '1', '1.25', '1.5', '2'].map((speed) => (
                  <MenuItem key={speed} value={speed}>
                    {speed}×
                  </MenuItem>
                ))}
              </TextField>
            }
          />
        </SettingsSection>

        {/* Recursos de demonstração — este é um protótipo sem back-end. */}
        <SettingsSection
          icon={LuTriangleAlert}
          title="Modo demonstração"
          description="Este projeto é um front-end estático com dados fictícios. Use os controles abaixo para ver como a interface se comporta em cada situação."
          color="#D98A0B"
        >
          <Alert severity="info" variant="outlined" sx={{ mb: 2, borderRadius: 2 }}>
            Nenhum dado é enviado para servidor algum. As alterações valem apenas para este
            navegador.
          </Alert>

          <SettingRow
            label="Simular conexão lenta"
            description="Aumenta o tempo de carregamento para exibir os esqueletos de carregamento."
            control={
              <Switch checked={demo.slowNetwork} onChange={(event) => updateDemo({ slowNetwork: event.target.checked })} />
            }
          />
          <SettingRow
            label="Simular falha de carregamento"
            description="Faz todas as consultas falharem, mostrando o estado de erro com nova tentativa."
            control={
              <Switch checked={demo.forceError} onChange={(event) => updateDemo({ forceError: event.target.checked })} />
            }
          />

          <Stack direction="row" spacing={1.5} sx={{ pt: 2.5 }}>
            <Button
              variant="outlined"
              color="inherit"
              size="small"
              startIcon={<LuRotateCcw size={14} />}
              onClick={() => {
                ;['c-1', 'c-2', 'c-3', 'c-4'].forEach(resetCourse)
              }}
            >
              Zerar meu progresso
            </Button>
          </Stack>
        </SettingsSection>
      </Stack>
    </PageTransition>
  );
}
