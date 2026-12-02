export const specs=[
  {
    "id": 1,
    "slug": "thread-calculator",
    "name": "Thread Calculator",
    "group": "Threads",
    "description": "Basic 60° thread geometry; input diameter and pitch, not certified limits.",
    "inputs": [
      {
        "id": "d",
        "label": "Basic major diameter (mm)",
        "value": 10,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "p",
        "label": "Pitch (mm)",
        "value": 1.5,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "s",
        "label": "Starts",
        "value": 1,
        "min": 1,
        "max": 100,
        "step": 1
      }
    ],
    "formula": "d₂ = d − 0.649519p; D₁ = d − 1.082532p; lead = starts × pitch",
    "mode": "limited"
  },
  {
    "id": 2,
    "slug": "unc-thread-calculator",
    "name": "UNC Thread Calculator",
    "group": "Threads",
    "description": "Basic unified geometry from user-entered inch diameter and TPI. Series identity and class limits are not verified.",
    "inputs": [
      {
        "id": "d",
        "label": "Basic major diameter (in)",
        "value": 0.138,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "p",
        "label": "Threads per inch",
        "value": 32,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "s",
        "label": "Starts",
        "value": 1,
        "min": 1,
        "max": 100,
        "step": 1
      }
    ],
    "formula": "p = 1/TPI; basic 60° geometry",
    "mode": "limited"
  },
  {
    "id": 3,
    "slug": "unf-thread-calculator",
    "name": "UNF Thread Calculator",
    "group": "Threads",
    "description": "Basic fine unified geometry from user-entered diameter and TPI; no class tolerance claims.",
    "inputs": [
      {
        "id": "d",
        "label": "Basic major diameter (in)",
        "value": 0.19,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "p",
        "label": "Threads per inch",
        "value": 32,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "s",
        "label": "Starts",
        "value": 1,
        "min": 1,
        "max": 100,
        "step": 1
      }
    ],
    "formula": "p = 1/TPI; basic 60° geometry",
    "mode": "limited"
  },
  {
    "id": 4,
    "slug": "metric-thread-calculator",
    "name": "Metric Thread Calculator",
    "group": "Threads",
    "description": "Calculate theoretical metric 60° basic diameters and lead angle; not ISO tolerance limits.",
    "inputs": [
      {
        "id": "d",
        "label": "Basic major diameter (mm)",
        "value": 10,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "p",
        "label": "Pitch (mm)",
        "value": 1.5,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "s",
        "label": "Starts",
        "value": 1,
        "min": 1,
        "max": 100,
        "step": 1
      }
    ],
    "formula": "d₂ = d − 0.649519p; D₁ = d − 1.082532p",
    "mode": "limited"
  },
  {
    "id": 5,
    "slug": "npt-thread-calculator",
    "name": "NPT Thread Calculator",
    "group": "Threads",
    "description": "Calculate basic reference-plane geometry for ten NPT sizes; complete gauge limits are not supplied.",
    "inputs": [],
    "formula": "Basic NPT reference-plane calculations are available above; full gauge and tolerance data remain unavailable.",
    "mode": "blocked"
  },
  {
    "id": 6,
    "slug": "tap-drill-calculator",
    "name": "Tap Drill Calculator",
    "group": "Threads",
    "description": "Approximate metric cutting-tap drill diameter from user-entered major diameter and pitch. Not a forming-tap recommendation.",
    "inputs": [
      {
        "id": "d",
        "label": "Major diameter (mm)",
        "value": 10,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "p",
        "label": "Pitch (mm)",
        "value": 1.5,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      }
    ],
    "formula": "Approximate cutting tap drill = d − p",
    "mode": "limited"
  },
  {
    "id": 7,
    "slug": "tolerance-calculator",
    "name": "Tolerance Calculator",
    "group": "Fits",
    "description": "Find limits and tolerance width using user-supplied signed deviations.",
    "inputs": [
      {
        "id": "d",
        "label": "Nominal size (mm)",
        "value": 25,
        "min": 0,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "lo",
        "label": "Lower deviation (mm)",
        "value": 0,
        "min": -1000000,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "hi",
        "label": "Upper deviation (mm)",
        "value": 0.021,
        "min": -1000000,
        "max": 1000000000,
        "step": "any"
      }
    ],
    "formula": "Lower = d + lo; upper = d + hi",
    "mode": "formula"
  },
  {
    "id": 8,
    "slug": "iso-fits-calculator",
    "name": "ISO Fits Calculator",
    "group": "Fits",
    "description": "ISO grade lookup blocked pending verified size-band data. Use manual limits in the clearance fit tool.",
    "inputs": [],
    "formula": "No ISO tolerance grade values inferred.",
    "mode": "blocked"
  },
  {
    "id": 9,
    "slug": "clearance-fit-calculator",
    "name": "Clearance Fit Calculator",
    "group": "Fits",
    "description": "Calculate signed clearance range and distinguish clearance, transition and interference.",
    "inputs": [
      {
        "id": "hl",
        "label": "Hole lower limit (mm)",
        "value": 25,
        "min": 0,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "hu",
        "label": "Hole upper limit (mm)",
        "value": 25.021,
        "min": 0,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "sl",
        "label": "Shaft lower limit (mm)",
        "value": 24.98,
        "min": 0,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "su",
        "label": "Shaft upper limit (mm)",
        "value": 24.993,
        "min": 0,
        "max": 1000000000,
        "step": "any"
      }
    ],
    "formula": "Cmin = Hmin − Smax; Cmax = Hmax − Smin",
    "mode": "formula"
  },
  {
    "id": 10,
    "slug": "interference-fit-calculator",
    "name": "Interference Fit Calculator",
    "group": "Fits",
    "description": "Find signed interference range from entered hole and shaft limits.",
    "inputs": [
      {
        "id": "hl",
        "label": "Hole lower limit (mm)",
        "value": 25,
        "min": 0,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "hu",
        "label": "Hole upper limit (mm)",
        "value": 25.021,
        "min": 0,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "sl",
        "label": "Shaft lower limit (mm)",
        "value": 24.98,
        "min": 0,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "su",
        "label": "Shaft upper limit (mm)",
        "value": 24.993,
        "min": 0,
        "max": 1000000000,
        "step": "any"
      }
    ],
    "formula": "Imin = Smin − Hmax; Imax = Smax − Hmin",
    "mode": "formula"
  },
  {
    "id": 11,
    "slug": "tolerance-stack-up-calculator",
    "name": "Tolerance Stack-up Calculator",
    "group": "Fits",
    "description": "Two-term signed dimension chain, worst-case and optional independent RSS half-width.",
    "inputs": [
      {
        "id": "a",
        "label": "Dimension A (mm)",
        "value": 20,
        "min": -1000000,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "ta",
        "label": "A symmetric tolerance (mm)",
        "value": 0.1,
        "min": 0,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "b",
        "label": "Signed dimension B (mm)",
        "value": -5,
        "min": -1000000,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "tb",
        "label": "B symmetric tolerance (mm)",
        "value": 0.05,
        "min": 0,
        "max": 1000000000,
        "step": "any"
      }
    ],
    "formula": "A+B; worst half-width = ta+tb; RSS = √(ta²+tb²)",
    "mode": "limited"
  },
  {
    "id": 12,
    "slug": "speeds-and-feeds-calculator",
    "name": "Speeds and Feeds Calculator",
    "group": "CNC",
    "description": "Calculate milling RPM, feed rate and explicit machine-limit comparison using your inputs.",
    "inputs": [
      {
        "id": "d",
        "label": "Effective diameter (mm)",
        "value": 10,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "v",
        "label": "Cutting speed (m/min)",
        "value": 100,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "z",
        "label": "Teeth",
        "value": 4,
        "min": 1,
        "max": 10000,
        "step": 1
      },
      {
        "id": "f",
        "label": "Feed per tooth (mm)",
        "value": 0.05,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "maxn",
        "label": "Machine RPM limit (0 = unspecified)",
        "value": 10000,
        "min": 0,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "maxf",
        "label": "Machine feed limit (mm/min; 0 = unspecified)",
        "value": 2000,
        "min": 0,
        "max": 1000000000,
        "step": "any"
      }
    ],
    "formula": "n=1000Vc/(πD); Vf=nzf",
    "mode": "formula"
  },
  {
    "id": 13,
    "slug": "spindle-speed-calculator",
    "name": "Spindle Speed Calculator",
    "group": "CNC",
    "description": "Calculate theoretical spindle speed from metric cutting speed and effective diameter.",
    "inputs": [
      {
        "id": "d",
        "label": "Effective diameter (mm)",
        "value": 10,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "v",
        "label": "Cutting speed (m/min)",
        "value": 100,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      }
    ],
    "formula": "n=1000Vc/(πD)",
    "mode": "formula"
  },
  {
    "id": 14,
    "slug": "cutting-speed-calculator",
    "name": "Cutting Speed Calculator",
    "group": "CNC",
    "description": "Calculate metric and imperial surface speed from RPM and effective diameter.",
    "inputs": [
      {
        "id": "d",
        "label": "Effective diameter (mm)",
        "value": 10,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "n",
        "label": "Spindle speed (RPM)",
        "value": 3183,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      }
    ],
    "formula": "Vc=πDn/1000",
    "mode": "formula"
  },
  {
    "id": 15,
    "slug": "feed-rate-calculator",
    "name": "Feed Rate Calculator",
    "group": "CNC",
    "description": "Compute feed rate from RPM, tooth count and feed per tooth (use one tooth for per-revolution input).",
    "inputs": [
      {
        "id": "n",
        "label": "Spindle speed (RPM)",
        "value": 3183,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "z",
        "label": "Teeth",
        "value": 4,
        "min": 1,
        "max": 10000,
        "step": 1
      },
      {
        "id": "f",
        "label": "Feed per tooth (mm)",
        "value": 0.05,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      }
    ],
    "formula": "Vf=nzf",
    "mode": "formula"
  },
  {
    "id": 16,
    "slug": "chip-load-calculator",
    "name": "Chip Load Calculator",
    "group": "CNC",
    "description": "Calculate feed per tooth, not instantaneous chip thickness.",
    "inputs": [
      {
        "id": "n",
        "label": "Spindle speed (RPM)",
        "value": 3183,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "z",
        "label": "Teeth",
        "value": 4,
        "min": 1,
        "max": 10000,
        "step": 1
      },
      {
        "id": "vf",
        "label": "Feed rate (mm/min)",
        "value": 636.6,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      }
    ],
    "formula": "fz=Vf/(nz)",
    "mode": "formula"
  },
  {
    "id": 17,
    "slug": "milling-calculator",
    "name": "Milling Calculator",
    "group": "CNC",
    "description": "Milling RPM, feed, material removal and ideal cutting time.",
    "inputs": [
      {
        "id": "d",
        "label": "Effective diameter (mm)",
        "value": 10,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "v",
        "label": "Cutting speed (m/min)",
        "value": 100,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "z",
        "label": "Teeth",
        "value": 4,
        "min": 1,
        "max": 10000,
        "step": 1
      },
      {
        "id": "f",
        "label": "Feed per tooth (mm)",
        "value": 0.05,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "ap",
        "label": "Axial depth (mm)",
        "value": 2,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "ae",
        "label": "Radial width (mm)",
        "value": 3,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "l",
        "label": "Cutting travel (mm)",
        "value": 100,
        "min": 0,
        "max": 1000000000,
        "step": "any"
      }
    ],
    "formula": "MRR=ap×ae×Vf; t=L/Vf",
    "mode": "formula"
  },
  {
    "id": 18,
    "slug": "turning-calculator",
    "name": "Turning Calculator",
    "group": "CNC",
    "description": "Turning speed, axial feed and annular material removal based on entered outer diameter and radial depth.",
    "inputs": [
      {
        "id": "d",
        "label": "Effective diameter (mm)",
        "value": 10,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "v",
        "label": "Cutting speed (m/min)",
        "value": 100,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "f",
        "label": "Feed per revolution (mm)",
        "value": 0.2,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "ap",
        "label": "Axial depth (mm)",
        "value": 2,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "l",
        "label": "Cutting travel (mm)",
        "value": 100,
        "min": 0,
        "max": 1000000000,
        "step": "any"
      }
    ],
    "formula": "MRR=πap(D−ap)×Vf; Vf=n×f",
    "mode": "formula"
  },
  {
    "id": 19,
    "slug": "drilling-calculator",
    "name": "Drilling Calculator",
    "group": "CNC",
    "description": "Drill RPM, feed per revolution, full-hole ideal MRR and net cutting time.",
    "inputs": [
      {
        "id": "d",
        "label": "Effective diameter (mm)",
        "value": 10,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "v",
        "label": "Cutting speed (m/min)",
        "value": 100,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "f",
        "label": "Feed per revolution (mm)",
        "value": 0.2,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "l",
        "label": "Cutting travel (mm)",
        "value": 100,
        "min": 0,
        "max": 1000000000,
        "step": "any"
      }
    ],
    "formula": "MRR=πD²Vf/4; t=L/Vf",
    "mode": "formula"
  },
  {
    "id": 20,
    "slug": "true-position-calculator",
    "name": "True Position Calculator",
    "group": "Geometry",
    "description": "Two-dimensional diametrical displacement from nominal coordinates, not full GD&T acceptance.",
    "inputs": [
      {
        "id": "x",
        "label": "Nominal X (mm)",
        "value": 0,
        "min": -1000000,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "y",
        "label": "Nominal Y (mm)",
        "value": 0,
        "min": -1000000,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "ax",
        "label": "Measured X (mm)",
        "value": 0.02,
        "min": -1000000,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "ay",
        "label": "Measured Y (mm)",
        "value": 0.03,
        "min": -1000000,
        "max": 1000000000,
        "step": "any"
      }
    ],
    "formula": "2√((ax−x)²+(ay−y)²)",
    "mode": "formula"
  },
  {
    "id": 21,
    "slug": "bonus-tolerance-calculator",
    "name": "Bonus Tolerance Calculator",
    "group": "Geometry",
    "description": "Simplified MMC arithmetic only; drawing applicability and actual feature size must be independently verified.",
    "inputs": [
      {
        "id": "kind",
        "label": "Feature type: 0 hole, 1 shaft",
        "value": 0,
        "min": 0,
        "max": 1,
        "step": 1
      },
      {
        "id": "mmc",
        "label": "MMC size (mm)",
        "value": 10,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "actual",
        "label": "Actual size (mm)",
        "value": 10.02,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "t",
        "label": "Specified diametric tolerance (mm)",
        "value": 0.05,
        "min": 0,
        "max": 1000000000,
        "step": "any"
      }
    ],
    "formula": "Hole bonus=actual−MMC; shaft bonus=MMC−actual",
    "mode": "limited"
  },
  {
    "id": 22,
    "slug": "tolerance-zone-visualizer",
    "name": "Tolerance Zone Visualizer",
    "group": "Geometry",
    "description": "Visualize a 2D circular zone and offset point; simplified geometric comparison only.",
    "inputs": [
      {
        "id": "x",
        "label": "X offset (mm)",
        "value": 0.02,
        "min": -1000000,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "y",
        "label": "Y offset (mm)",
        "value": 0.03,
        "min": -1000000,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "t",
        "label": "Zone diameter (mm)",
        "value": 0.1,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      }
    ],
    "formula": "Offset radius=√(x²+y²); zone radius=t/2",
    "mode": "formula"
  },
  {
    "id": 23,
    "slug": "metal-removal-rate-calculator",
    "name": "Metal Removal Rate Calculator",
    "group": "CNC",
    "description": "Choose milling, turning or drilling and calculate theoretical volumetric removal from entered dimensions and feed.",
    "inputs": [
      {
        "id": "kind",
        "label": "Process: 0 milling, 1 turning, 2 drilling",
        "value": 0,
        "min": 0,
        "max": 2,
        "step": 1
      },
      {
        "id": "d",
        "label": "Effective diameter (mm)",
        "value": 10,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "ap",
        "label": "Axial depth (mm)",
        "value": 2,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "ae",
        "label": "Radial width (mm)",
        "value": 3,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "vf",
        "label": "Feed rate (mm/min)",
        "value": 636.6,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      }
    ],
    "formula": "Milling ap×ae×Vf; turning πap(D−ap)Vf; drilling πD²Vf/4",
    "mode": "formula"
  },
  {
    "id": 24,
    "slug": "bolt-circle-calculator",
    "name": "Bolt Circle Calculator",
    "group": "Shop",
    "description": "Generate hole coordinates for evenly spaced holes with center offset and start angle.",
    "inputs": [
      {
        "id": "d",
        "label": "Pitch circle diameter (mm)",
        "value": 100,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "n",
        "label": "Hole count",
        "value": 6,
        "min": 1,
        "max": 360,
        "step": 1
      },
      {
        "id": "a",
        "label": "Start angle (degrees)",
        "value": 0,
        "min": -36000,
        "max": 36000,
        "step": "any"
      },
      {
        "id": "x",
        "label": "Center X (mm)",
        "value": 0,
        "min": -1000000,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "y",
        "label": "Center Y (mm)",
        "value": 0,
        "min": -1000000,
        "max": 1000000000,
        "step": "any"
      }
    ],
    "formula": "x=cx+r cos θ; y=cy+r sin θ",
    "mode": "formula"
  },
  {
    "id": 25,
    "slug": "sine-bar-calculator",
    "name": "Sine Bar Calculator",
    "group": "Shop",
    "description": "Calculate gauge-block height for a known roller-center distance and angle, or reverse.",
    "inputs": [
      {
        "id": "l",
        "label": "Roller-center distance (mm)",
        "value": 100,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "a",
        "label": "Angle (degrees)",
        "value": 30,
        "min": 0,
        "max": 90,
        "step": "any"
      },
      {
        "id": "h",
        "label": "Height for reverse calculation (mm)",
        "value": 50,
        "min": 0,
        "max": 1000000000,
        "step": "any"
      }
    ],
    "formula": "h=L sin θ; θ=asin(h/L)",
    "mode": "formula"
  },
  {
    "id": 26,
    "slug": "sine-plate-calculator",
    "name": "Sine Plate Calculator",
    "group": "Shop",
    "description": "Single-axis sine plate calculation from pivot/roller-center geometry only.",
    "inputs": [
      {
        "id": "l",
        "label": "Effective center distance (mm)",
        "value": 200,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "a",
        "label": "Tilt angle (degrees)",
        "value": 15,
        "min": 0,
        "max": 90,
        "step": "any"
      },
      {
        "id": "h",
        "label": "Height for reverse calculation (mm)",
        "value": 50,
        "min": 0,
        "max": 1000000000,
        "step": "any"
      }
    ],
    "formula": "h=L sin θ; θ=asin(h/L)",
    "mode": "formula"
  },
  {
    "id": 27,
    "slug": "scallop-height-calculator",
    "name": "Scallop Height Calculator",
    "group": "Shop",
    "description": "Flat-surface ideal ball-end geometry: stepover to scallop height and reverse.",
    "inputs": [
      {
        "id": "r",
        "label": "Ball radius (mm)",
        "value": 5,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "s",
        "label": "Stepover (mm)",
        "value": 1,
        "min": 0,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "h",
        "label": "Target height for reverse (mm)",
        "value": 0.025,
        "min": 0,
        "max": 1000000000,
        "step": "any"
      }
    ],
    "formula": "h=r−√(r²−(s/2)²); s=2√(2rh−h²)",
    "mode": "formula"
  },
  {
    "id": 28,
    "slug": "machining-time-calculator",
    "name": "Machining Time Calculator",
    "group": "Shop",
    "description": "Estimate net cutting time plus explicit non-cutting time, with multiple passes.",
    "inputs": [
      {
        "id": "l",
        "label": "Cutting travel (mm)",
        "value": 100,
        "min": 0,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "vf",
        "label": "Feed rate (mm/min)",
        "value": 636.6,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "n",
        "label": "Pass count",
        "value": 2,
        "min": 1,
        "max": 100000,
        "step": 1
      },
      {
        "id": "extra",
        "label": "Total non-cutting time (min)",
        "value": 0.5,
        "min": 0,
        "max": 1000000000,
        "step": "any"
      }
    ],
    "formula": "t=L×passes/Vf + non-cutting time",
    "mode": "formula"
  },
  {
    "id": 29,
    "slug": "inch-fraction-calculator",
    "name": "Inch Fraction Calculator",
    "group": "Conversions",
    "description": "Approximate decimal inches by a selected denominator and report conversion error.",
    "inputs": [
      {
        "id": "x",
        "label": "Decimal inches",
        "value": 0.3125,
        "min": -1000000,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "n",
        "label": "Denominator",
        "value": 64,
        "min": 1,
        "max": 100000,
        "step": 1
      }
    ],
    "formula": "round(x×denominator)/denominator; mm=x×25.4",
    "mode": "formula"
  },
  {
    "id": 30,
    "slug": "hardness-conversion-calculator",
    "name": "Hardness Conversion Calculator",
    "group": "Conversions",
    "description": "Estimate HRC, HV and HBW for hardened non-austenitic steel or HRB, HV and HBS for soft steel using separate sparse reference points; optional calibration remains available.",
    "inputs": [],
    "formula": "Conversion blocked pending approved material-specific data.",
    "mode": "blocked"
  },
  {
    "id": 31,
    "slug": "sfm-to-rpm-calculator",
    "name": "SFM to RPM Calculator",
    "group": "Conversions",
    "description": "Convert surface feet per minute and diameter in inches to RPM and reverse.",
    "inputs": [
      {
        "id": "d",
        "label": "Diameter (in)",
        "value": 0.5,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "v",
        "label": "Surface feet per minute",
        "value": 100,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "n",
        "label": "Spindle speed (RPM)",
        "value": 3183,
        "min": 0.000001,
        "max": 1000000000,
        "step": "any"
      }
    ],
    "formula": "n=12×SFM/(πD); SFM=πDn/12",
    "mode": "formula"
  },
  {
    "id": 32,
    "slug": "metric-imperial-converter",
    "name": "Metric Imperial Converter",
    "group": "Conversions",
    "description": "Convert lengths, surface speeds and volumes using exact inch and foot relationships.",
    "inputs": [
      {
        "id": "x",
        "label": "Value (mm, m/min or cm³)",
        "value": 25.4,
        "min": -1000000000,
        "max": 1000000000,
        "step": "any"
      },
      {
        "id": "kind",
        "label": "Quantity: 0 length, 1 speed, 2 volume",
        "value": 0,
        "min": 0,
        "max": 2,
        "step": 1
      }
    ],
    "formula": "1 in=25.4 mm; 1 ft=0.3048 m; 1 in³=16.387064 cm³",
    "mode": "formula"
  }
];
function calculate(id,o){
 const bad=m=>{throw new Error(m)}, pi=Math.PI, n=(v,d)=>1000*v/(pi*d), res=[], put=(label,value,unit="")=>{if(typeof value==="number"&&!Number.isFinite(value))bad("Result outside numeric range");res.push({label,value,unit})}, rate=(v)=>{put("Feed rate",v,"mm/min");put("Feed rate",v/25.4,"in/min")}, speed=(r)=>put("Spindle speed",r,"RPM"), mrr=(q)=>{put("Removal rate",q/1000,"cm³/min");put("Removal rate",q/(25.4**3),"in³/min")};
 if([1,2,3,4].includes(id)){const p=id===2||id===3?1/o.p:o.p,d=o.d, u=id===2||id===3?"in":"mm", mid=d-0.6495190528*p, minor=d-1.0825317547*p; if(minor<=0)bad("Pitch too large for this basic profile");put("Basic major diameter",d,u);put("Basic pitch diameter",mid,u);put("Basic internal minor diameter",minor,u);put("Lead",p*o.s,u);put("Basic lead angle",Math.atan(p*o.s/(pi*mid))*180/pi,"°");put("Pitch",p,u);put("TPI",(u==="in"?1:25.4)/p);return res}
 if(id===6){if(o.p>=o.d)bad("Pitch must be less than diameter");put("Approximate cutting tap drill",o.d-o.p,"mm");put("Approximate cutting tap drill",(o.d-o.p)/25.4,"in")}
 if(id===7){if(o.lo>o.hi||o.d+o.lo<0)bad("Invalid deviation limits");put("Lower limit",o.d+o.lo,"mm");put("Upper limit",o.d+o.hi,"mm");put("Tolerance width",o.hi-o.lo,"mm")}
 if(id===9||id===10){if(o.hl>o.hu||o.sl>o.su)bad("Lower limit exceeds upper");let a=o.hl-o.su,b=o.hu-o.sl;put("Minimum "+(id===9?"clearance":"interference"),id===9?a:-b,"mm");put("Maximum "+(id===9?"clearance":"interference"),id===9?b:-a,"mm");put("Fit",a===0&&b===0?"Line-to-line (zero clearance)":a>=0?"Clearance (zero boundary included)":b<=0?"Interference (zero boundary included)":"Transition")}
 if(id===11){let c=o.a+o.b,w=o.ta+o.tb;put("Nominal chain",c,"mm");put("Worst-case lower",c-w,"mm");put("Worst-case upper",c+w,"mm");put("RSS half-width (independent equal-confidence assumption)",Math.hypot(o.ta,o.tb),"mm")}
 if(id===12){let r=n(o.v,o.d),v=r*o.z*o.f;speed(r);rate(v);put("Limit comparison",o.maxn&&r>o.maxn||o.maxf&&v>o.maxf?"Entered limit exceeded":"No entered limit exceeded")}
 if(id===13)speed(n(o.v,o.d));
 if(id===14){let v=pi*o.d*o.n/1000;put("Surface speed",v,"m/min");put("Surface speed",v/0.3048,"SFM")}
 if(id===15)rate(o.n*o.z*o.f);
 if(id===16){let f=o.vf/(o.n*o.z);put("Feed per tooth",f,"mm");put("Feed per tooth",f/25.4,"in")}
 if(id===17||id===18||id===19){let r=n(o.v,o.d),v=r*o.f*(id===17?o.z:1);if(id===17&&o.ae>o.d)bad("Radial width exceeds diameter");if(id===18&&o.ap>o.d/2)bad("Radial depth exceeds radius");speed(r);rate(v);mrr((id===17?o.ap*o.ae:id===18?pi*o.ap*(o.d-o.ap):pi*o.d**2/4)*v);put("Net cutting time",o.l/v,"min")}
 if(id===20)put("Diametrical position error",2*Math.hypot(o.ax-o.x,o.ay-o.y),"mm");
 if(id===21){let b=o.kind===0?o.actual-o.mmc:o.mmc-o.actual;if(b< -1e-12)bad("Actual size is beyond MMC in this simplified model");put("Bonus tolerance",Math.max(0,b),"mm");put("Total diametric tolerance",o.t+Math.max(0,b),"mm")}
 if(id===22){put("Offset radius",Math.hypot(o.x,o.y),"mm");put("Zone radius",o.t/2,"mm");put("2D point comparison",Math.hypot(o.x,o.y)<=o.t/2?"Within circle":"Outside circle")}
 if(id===23){if(o.kind===0&&o.ae>o.d)bad("Width exceeds diameter");if(o.kind===1&&o.ap>o.d/2)bad("Depth exceeds radius");mrr((o.kind===0?o.ap*o.ae:o.kind===1?pi*o.ap*(o.d-o.ap):pi*o.d**2/4)*o.vf)}
 if(id===24){for(let i=0;i<o.n;i++){let a=(o.a+i*360/o.n)*pi/180;put("Hole "+(i+1),`${(o.x+o.d/2*Math.cos(a)).toFixed(6)}, ${(o.y+o.d/2*Math.sin(a)).toFixed(6)}`,"X, Y mm")}}
 if(id===25||id===26){
  if(o.h>o.l)bad("Height exceeds center distance");
  if(o.a!==undefined)put("Gauge block height",o.l*Math.sin(o.a*pi/180),"mm");
  if(o.h!==undefined)put("Reverse angle",Math.asin(o.h/o.l)*180/pi,"°");
 }
 if(id===27){
  if(o.s>2*o.r||o.h>o.r)bad("Outside flat-surface ball geometry");
  if(o.s!==undefined)put("Scallop height",(o.s/2)**2/(o.r+Math.sqrt(Math.max(0,o.r**2-(o.s/2)**2))),"mm");
  if(o.h!==undefined)put("Reverse stepover",2*Math.sqrt(2*o.r*o.h-o.h**2),"mm");
 }
 if(id===28){put("Net cutting time",o.l*o.n/o.vf,"min");put("Total time",o.l*o.n/o.vf+o.extra,"min")}
 if(id===29){let k=Math.sign(o.x)*Math.round(Math.abs(o.x)*o.n),g=(a,b)=>b?g(b,a%b):a,div=g(Math.abs(k),o.n);put("Nearest fraction",`${k/div}/${o.n/div}`,"in");put("Signed approximation error",k/o.n-o.x,"in");put("Exact input",o.x*25.4,"mm")}
 if(id===31){
  if(o.v!==undefined)speed(12*o.v/(pi*o.d));
  if(o.n!==undefined)put("Reverse surface speed",pi*o.d*o.n/12,"SFM");
 }
 if(id===32){put("Imperial value",o.x/[25.4,0.3048,16.387064][o.kind],["in","SFM","in³"][o.kind])}
 if(!res.length)bad("Data-dependent mode is unavailable pending verification.");return res
}
// The process selection determines which dimensions participate in the MRR model.
export function fieldApplies(spec, field, raw) {
 if (spec.id !== 23) return true;
 const kind = Number(raw.kind);
 if (field.id === 'ap') return kind !== 2;
 if (field.id === 'ae') return kind !== 1 && kind !== 2;
 return true;
}
const alternateInputs={25:['a','h'],26:['a','h'],27:['s','h'],31:['v','n']};
export function fieldCanBeBlank(spec,field){
 return alternateInputs[spec.id]?.includes(field.id)??false;
}

export function run(spec,raw){
 if(spec.mode==="blocked")throw Error("Data approval required");
 const o={};
 for(const f of spec.inputs){
  if(!fieldApplies(spec,f,o))continue;
  const v=raw[f.id];
  if(v===null||v===undefined||String(v).trim()===""){
   if(fieldCanBeBlank(spec,f))continue;
   throw Error(f.label+" is required");
  }
  const x=Number(v);
  if(!Number.isFinite(x)||x<f.min||x>f.max||(f.step===1&&!Number.isInteger(x)))throw Error("Invalid "+f.label);
  o[f.id]=x;
 }
 const alternatives=alternateInputs[spec.id];
 if(alternatives&&!alternatives.some(id=>Object.hasOwn(o,id))){
  const labels=spec.inputs.filter(f=>alternatives.includes(f.id)).map(f=>f.label);
  throw Error("Enter "+labels.join(" or "));
 }
 return calculate(spec.id,o);
}
