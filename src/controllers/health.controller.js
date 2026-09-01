// ROL: Endpoint de health check para verificar el estado de la API.
//Sirve para que servicios de monitoreo (como AWS Health Check, Uptime Robot, etc.) puedan verificar si tu API está viva y funcionando correctamente.

import config from "../config/env.config.js";

export const getHealth = (req, res) => {
  res.status(200).json({
    success: true,
    status: "OK",
    environment: config.NODE_ENV,
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
};
