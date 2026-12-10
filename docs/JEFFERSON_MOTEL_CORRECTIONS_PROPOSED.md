# Correcciones propuestas — README y créditos de Jefferson Motel

**Repositorio destino:** `D:\Proyectos\Jefferson-Motel\repository/`  
**Estado:** Borrador de correcciones, sin aplicar a los originales.  
**Fecha:** 2026-12-10

---

## 1. README.md (inglés) — correcciones propuestas

### Tabla de proyectos (si existe) o sección Jefferson Motel

**Estado actual:** Describe el proyecto como "En desarrollo" con solo Blender.  
**Corrección propuesta:**

```
| **Jefferson Motel** | Academic recreation of the Jefferson Motel interior (GTA: San Andreas reference) with Blender → Unity URP pipeline: modeling, UVs, baking, LOD, baked lighting and occlusion. University project completed in 2026. | Blender · Unity URP | Completed (academic) | [GitHub](https://github.com/Matixvc/Jefferson-Motel) · [ArtStation](https://www.artstation.com/artwork/dLQmQX) |
```

### Sección "Herramientas y recuperación" o "Tecnologías"

**Actualizar:** Cambiar "Blender 5.2.2 LTS (solo)" por "Blender + Unity URP" y reflejar que la integración Unity ya está completada, no prevista.

---

## 2. README.es.md (español) — correcciones propuestas

**Estado actual:** Describe el proyecto como "En desarrollo" con solo Blender.  
**Corrección propuesta:**

```
| **Jefferson Motel** | Recreación académica del interior de Jefferson Motel (referencia de GTA: San Andreas) con pipeline Blender → Unity URP: modelado, UVs, baking, LOD, iluminación horneada y oclusión. Proyecto universitario completado en 2026. | Blender · Unity URP | Completado (académico) | [GitHub](https://github.com/Matixvc/Jefferson-Motel) · [ArtStation](https://www.artstation.com/artwork/dLQmQX) |
```

---

## 3. credits-and-provenance.md — correcciones propuestas

### Declaración de asistencia de IA (agregar)

```
## Asistencia de inteligencia artificial

El modelado del escenario, mobiliario y objetos se realizó con asistencia de herramientas de inteligencia artificial (ChatGPT, Gemini, Claude) como recurso complementario para investigación, planificación técnica y depuración. El UV Mapping, Texture Baking y la implementación en Unity URP fueron realizados personalmente por el autor sin asistencia de IA en la ejecución final.

Todas las sugerencias generadas mediante IA se revisaron, adaptaron y verificaron antes de incorporarse al proyecto. Las decisiones técnicas, la implementación y la validación final forman parte del proceso de desarrollo del autor.
```

### Recursos de terceros (actualizar estado)

| Recurso | Proveedor | Estado de licencia | Decisión |
|---|---|---|---|
| Blendkit materiales | BlenderKit | Adquiridos legalmente por el autor | Verificar términos de uso |
| Poliigon texturas | Poliigon | IDs 7174, 5212, 7486, 7827, 7037 | No redistribuir fuentes ni bakes |
| TextMesh Pro / fuentes | Unity | OFL para LiberationSans | No cubre otros recursos |
| Audio / música / video | Tercero | Pendiente de verificación | No distribuir |

---

## 4. Declaración de independencia de Rockstar Games (incluir en ambos README)

```
Jefferson Motel es una recreación académica independiente inspirada en el interior de Jefferson Motel de GTA: San Andreas. No tiene afiliación ni respaldo oficial de Rockstar Games. Es un proyecto universitario, no un producto oficial.
```

---

## 5. Métricas técnicas verificadas (para incluir en documentación)

- 68 mallas exportadas (FBX)
- 4.471 triángulos sumando todos los niveles LOD exportados
- 18 grupos LOD guardados
- 77 mapas de textura exportados a 2K (2048×2048)
- 30 materiales de Unity
- 2 lightmaps horneadas con mapas de dirección
- Datos de oclusión presentes y referenciados

**Nota:** Estas cifras son inspecciones de archivos, no métricas de rendimiento en tiempo real (no se afirma FPS, GPU memory, draw calls).

---

## 6. Recursos que permanecen privados (no incluir en repositorio público)

- Archivos fuente .blend (escena Blender principal)
- Texturas horneadas (bakes) y mapas de textura originales
- Materiales originales de BlenderKit y Poliigon
- Paquete .unitypackage (recuperación, no proyecto completo)
- Videos MP4 (master y clips técnicos)
- Capturas originales en resolución máxima (solo WebP derivados autorizados para exhibición)

---

## 7. Enlaces oficiales a incluir

- GitHub: https://github.com/Matixvc/Jefferson-Motel
- YouTube: https://youtu.be/HfhlXWeZFMM
- ArtStation: https://www.artstation.com/artwork/dLQmQX

---

**Nota:** Estas correcciones están preparadas para revisión y aplicación posterior por el autor del repositorio Jefferson-Motel. No se modificaron los archivos originales de `D:\Proyectos\Jefferson-Motel\` ni de `D:\Proyectos\Motel_Jefferson\`.