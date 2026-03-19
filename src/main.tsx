import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ConfigProvider, theme } from 'antd'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
<ConfigProvider
  theme={{
    algorithm: theme.darkAlgorithm,
    token: {
      colorPrimary: '#b27fcc',       // lila suave y elegante para primario
      colorInfo: '#b27fcc',          // igual que primario para info
      colorSuccess: '#66ff99',      
      colorWarning: '#ff66aa',       // rosa claro para warning
      colorError: '#ff3366',         // rojo/neón fuerte para error

      colorBgBase: '#2b2530',        // fondo gris púrpura degradado
      colorBgContainer: '#4a3f55',   // contenedor morado grisáceo claro
      colorTextBase: '#d3c9d9',      // texto claro lavanda 

      borderRadius: 12,
    },
  }}
>
      <App />
    </ConfigProvider>
  </StrictMode>,
)
