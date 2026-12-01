export const modes=[
  {
    "id": "three-wire",
    "title": "Three-wire measurement · ideal geometry",
    "tools": [
      1,
      2,
      3,
      4
    ],
    "description": "External parallel symmetrical 60° single-start geometry only. Assumes a valid calibrated wire, proper flank contact and negligible helix/elastic corrections. Does not assess class limits or certify measured threads.",
    "inputs": [
      {
        "id": "p",
        "label": "Pitch (mm)",
        "value": 1.5,
        "min": 0.000001,
        "max": 1000000000,
        "integer": false
      },
      {
        "id": "e",
        "label": "Pitch diameter (mm)",
        "value": 9.026,
        "min": 0.000001,
        "max": 1000000000,
        "integer": false
      },
      {
        "id": "w",
        "label": "Wire diameter (mm)",
        "value": 0.866025,
        "min": 0.000001,
        "max": 1000000000,
        "integer": false
      },
      {
        "id": "m",
        "label": "Measured over wires (mm)",
        "value": 10.325,
        "min": 0.000001,
        "max": 1000000000,
        "integer": false
      }
    ],
    "formula": "M=E+3W−√3P/2; E=M−3W+√3P/2",
    "source": "https://waldengage.com/tools/pitch-diameter-calculator/"
  },
  {
    "id": "hole-shaft-basis",
    "title": "H/h basis from supplied tolerance widths",
    "tools": [
      7,
      8
    ],
    "description": "Enter verified tolerance widths from the drawing or applicable standard. Does not determine the width from a grade.",
    "inputs": [
      {
        "id": "d",
        "label": "Nominal size (mm)",
        "value": 25,
        "min": 0.000001,
        "max": 1000000000,
        "integer": false
      },
      {
        "id": "h",
        "label": "Hole H tolerance width (mm)",
        "value": 0.021,
        "min": 0,
        "max": 1000000000,
        "integer": false
      },
      {
        "id": "s",
        "label": "Shaft h tolerance width (mm)",
        "value": 0.013,
        "min": 0,
        "max": 1000000000,
        "integer": false
      }
    ],
    "formula": "H lower=D; H upper=D+TH; h lower=D−Ts; h upper=D",
    "source": "https://www.standards.iteh.ai/catalog/standards/cen/3d33f18f-5a18-420b-a23a-f193a217d3c4/en-iso-286-1-2010"
  },
  {
    "id": "reverse-feed",
    "title": "Reverse RPM and feed calculation",
    "tools": [
      12,
      13,
      14,
      15,
      16,
      17,
      18,
      19
    ],
    "description": "Use an effective diameter and teeth count for milling; enter one tooth to express feed per revolution.",
    "inputs": [
      {
        "id": "d",
        "label": "Effective diameter (mm)",
        "value": 10,
        "min": 0.000001,
        "max": 1000000000,
        "integer": false
      },
      {
        "id": "n",
        "label": "RPM",
        "value": 3000,
        "min": 0.000001,
        "max": 1000000000,
        "integer": false
      },
      {
        "id": "vf",
        "label": "Feed rate (mm/min)",
        "value": 600,
        "min": 0.000001,
        "max": 1000000000,
        "integer": false
      },
      {
        "id": "z",
        "label": "Teeth (1 for per revolution)",
        "value": 4,
        "min": 1,
        "max": 10000,
        "integer": true
      }
    ],
    "formula": "Vc=πDn/1000; f=Vf/(nz)",
    "source": "https://www.sandvik.coromant.com/en-gb/knowledge/machining-formulas-definitions/milling-formulas-definitions"
  },
  {
    "id": "radial-thinning",
    "title": "Radial chip thinning · geometric model",
    "tools": [
      12,
      16,
      17
    ],
    "description": "90° peripheral milling, constant radial engagement; ideal maximum chip thickness from entered feed per tooth. Not a feed recommendation.",
    "inputs": [
      {
        "id": "d",
        "label": "Cutter diameter (mm)",
        "value": 10,
        "min": 0.000001,
        "max": 1000000000,
        "integer": false
      },
      {
        "id": "ae",
        "label": "Radial engagement (mm)",
        "value": 1,
        "min": 0.000001,
        "max": 1000000000,
        "integer": false
      },
      {
        "id": "fz",
        "label": "Feed per tooth (mm)",
        "value": 0.05,
        "min": 0.000001,
        "max": 1000000000,
        "integer": false
      },
      {
        "id": "target",
        "label": "User-supplied target chip thickness (mm)",
        "value": 0.03,
        "min": 0.000001,
        "max": 1000000000,
        "integer": false
      }
    ],
    "formula": "k=√(1−(1−2ae/D)²) when ae<D/2; else k=1; hmax=fz×k",
    "source": "https://www.sandvik.coromant.com/en-gb/knowledge/machining-formulas-definitions/milling-formulas-definitions"
  },
  {
    "id": "ball-effective",
    "title": "Ball-nose effective cutting diameter",
    "tools": [
      12,
      17,
      27
    ],
    "description": "Ideal untilted spherical tool on a plane, depth no greater than radius. No machining setting recommendation.",
    "inputs": [
      {
        "id": "d",
        "label": "Ball diameter (mm)",
        "value": 10,
        "min": 0.000001,
        "max": 1000000000,
        "integer": false
      },
      {
        "id": "ap",
        "label": "Axial depth (mm)",
        "value": 0.5,
        "min": 0.000001,
        "max": 1000000000,
        "integer": false
      }
    ],
    "formula": "De=2√(ap(D−ap))",
    "source": "https://www.sandvik.coromant.com/en-gb/knowledge/machining-formulas-definitions/milling-formulas-definitions"
  },
  {
    "id": "power-torque",
    "title": "Power and torque estimate",
    "tools": [
      12,
      17,
      18,
      19,
      23
    ],
    "description": "Uses your own effective specific cutting force and material removal rate. Input efficiency is an assumed ratio. No material data or automatic safe limit.",
    "inputs": [
      {
        "id": "q",
        "label": "Removal rate (cm³/min)",
        "value": 50,
        "min": 0.000001,
        "max": 1000000000,
        "integer": false
      },
      {
        "id": "kc",
        "label": "Effective specific cutting force (N/mm²)",
        "value": 1800,
        "min": 0.000001,
        "max": 1000000000,
        "integer": false
      },
      {
        "id": "n",
        "label": "RPM",
        "value": 3000,
        "min": 0.000001,
        "max": 1000000000,
        "integer": false
      },
      {
        "id": "eff",
        "label": "Efficiency (0–1)",
        "value": 0.8,
        "min": 0.000001,
        "max": 1,
        "integer": false
      }
    ],
    "formula": "Pc=Qkc/60000 kW; T=Pc×1000/(2πn/60); input power=Pc/η",
    "source": "https://www.sandvik.coromant.com/en-gb/knowledge/machining-formulas-definitions/milling-formulas-definitions"
  },
  {
    "id": "circle-reverse",
    "title": "Reverse bolt circle from three points",
    "tools": [
      24
    ],
    "description": "Calculate the unique circumcircle of three non-collinear points. Near-collinear points are rejected; measurement error affects the result.",
    "inputs": [
      {
        "id": "x1",
        "label": "Point 1 X (mm)",
        "value": 50,
        "min": -1000000,
        "max": 1000000000,
        "integer": false
      },
      {
        "id": "y1",
        "label": "Point 1 Y (mm)",
        "value": 0,
        "min": -1000000,
        "max": 1000000000,
        "integer": false
      },
      {
        "id": "x2",
        "label": "Point 2 X (mm)",
        "value": 0,
        "min": -1000000,
        "max": 1000000000,
        "integer": false
      },
      {
        "id": "y2",
        "label": "Point 2 Y (mm)",
        "value": 50,
        "min": -1000000,
        "max": 1000000000,
        "integer": false
      },
      {
        "id": "x3",
        "label": "Point 3 X (mm)",
        "value": -50,
        "min": -1000000,
        "max": 1000000000,
        "integer": false
      },
      {
        "id": "y3",
        "label": "Point 3 Y (mm)",
        "value": 0,
        "min": -1000000,
        "max": 1000000000,
        "integer": false
      }
    ],
    "formula": "Solve perpendicular-bisector equations for center; diameter=2×radius",
    "source": "Independent plane geometry"
  },
  {
    "id": "taper-reference",
    "title": "Reference-plane taper geometry",
    "tools": [
      5
    ],
    "description": "Generic diametral taper using a user-supplied reference diameter and taper ratio. This is NOT an NPT nominal-size lookup, gauge dimension or compliance calculation.",
    "inputs": [
      {
        "id": "d",
        "label": "Known reference diameter (mm)",
        "value": 20,
        "min": 0.000001,
        "max": 1000000000,
        "integer": false
      },
      {
        "id": "x",
        "label": "Signed axial displacement (mm)",
        "value": 8,
        "min": -1000000,
        "max": 1000000000,
        "integer": false
      },
      {
        "id": "ratio",
        "label": "Axial length per unit diameter change",
        "value": 16,
        "min": 0.000001,
        "max": 1000000000,
        "integer": false
      }
    ],
    "formula": "D(x)=Dref+x/ratio",
    "source": "Independent linear taper geometry"
  },
  {
    "id": "stack-three",
    "title": "Three-term signed tolerance chain",
    "tools": [
      11
    ],
    "description": "Three signed dimensions with independent symmetric tolerance half-widths. RSS is not a guaranteed tolerance limit.",
    "inputs": [
      {
        "id": "a",
        "label": "Signed A (mm)",
        "value": 25,
        "min": -1000000,
        "max": 1000000000,
        "integer": false
      },
      {
        "id": "ta",
        "label": "A half-width (mm)",
        "value": 0.1,
        "min": 0,
        "max": 1000000000,
        "integer": false
      },
      {
        "id": "b",
        "label": "Signed B (mm)",
        "value": -10,
        "min": -1000000,
        "max": 1000000000,
        "integer": false
      },
      {
        "id": "tb",
        "label": "B half-width (mm)",
        "value": 0.05,
        "min": 0,
        "max": 1000000000,
        "integer": false
      },
      {
        "id": "c",
        "label": "Signed C (mm)",
        "value": 5,
        "min": -1000000,
        "max": 1000000000,
        "integer": false
      },
      {
        "id": "tc",
        "label": "C half-width (mm)",
        "value": 0.02,
        "min": 0,
        "max": 1000000000,
        "integer": false
      }
    ],
    "formula": "Nominal=A+B+C; worst half-width=sum; RSS=√sum of squares",
    "source": "Independent arithmetic"
  },
  {
    "id": "fraction-to-decimal",
    "title": "Fraction to decimal and millimeters",
    "tools": [
      29,
      32
    ],
    "description": "Convert a signed numerator and positive denominator; no guessing from text.",
    "inputs": [
      {
        "id": "a",
        "label": "Numerator",
        "value": 5,
        "min": -1000000,
        "max": 1000000,
        "integer": true
      },
      {
        "id": "b",
        "label": "Denominator",
        "value": 16,
        "min": 1,
        "max": 1000000,
        "integer": true
      }
    ],
    "formula": "in=a/b; mm=in×25.4",
    "source": "Exact SI inch conversion"
  },
  {
    "id": "imperial-to-metric",
    "title": "Imperial to metric conversion",
    "tools": [
      32
    ],
    "description": "Choose length, speed or volume using exact unit definitions.",
    "inputs": [
      {
        "id": "x",
        "label": "Value (in, SFM or in³)",
        "value": 1,
        "min": -1000000000,
        "max": 1000000000,
        "integer": false
      },
      {
        "id": "kind",
        "label": "Quantity: 0 length, 1 speed, 2 volume",
        "value": 0,
        "min": 0,
        "max": 2,
        "integer": true
      }
    ],
    "formula": "mm=in×25.4; m/min=SFM×0.3048; cm³=in³×16.387064",
    "source": "Exact SI inch and foot conversions"
  }
,
{
  "id": "hardness-interpolation",
  "title": "Hardness conversion from your calibration points",
  "tools": [
    30
  ],
  "description": "Supply two paired measurements from the same material, condition and test methods. Default numbers are synthetic interpolation examples, NOT material hardness data. No extrapolation, no ASTM E140 lookup or acceptance decision.",
  "inputs": [
    {
      "id": "x0",
      "label": "Source-scale value at point A",
      "value": 20,
      "min": 0,
      "max": 1000000000,
      "integer": false
    },
    {
      "id": "y0",
      "label": "Target-scale value at point A",
      "value": 200,
      "min": 0,
      "max": 1000000000,
      "integer": false
    },
    {
      "id": "x1",
      "label": "Source-scale value at point B",
      "value": 40,
      "min": 0,
      "max": 1000000000,
      "integer": false
    },
    {
      "id": "y1",
      "label": "Target-scale value at point B",
      "value": 400,
      "min": 0,
      "max": 1000000000,
      "integer": false
    },
    {
      "id": "x",
      "label": "Source-scale value to interpolate",
      "value": 30,
      "min": 0,
      "max": 1000000000,
      "integer": false
    }
  ],
  "formula": "y = y0 + (x−x0)(y1−y0)/(x1−x0)",
  "source": "https://store.astm.org/standards/e140"
},
{
  "id": "thread-limit-check",
  "title": "Thread diameter limits from supplied drawing deviations",
  "tools": [
    1,
    2,
    3,
    4
  ],
  "description": "Enter one diameter's nominal value and signed lower/upper deviations from your approved drawing or standard. This is a single dimensional comparison, not a thread-class lookup or a gaging decision.",
  "inputs": [
    {
      "id": "d",
      "label": "Nominal diameter (mm)",
      "value": 10,
      "min": 0.000001,
      "max": 1000000000,
      "integer": false
    },
    {
      "id": "lo",
      "label": "Lower deviation (mm)",
      "value": -0.02,
      "min": -1000000,
      "max": 1000000000,
      "integer": false
    },
    {
      "id": "hi",
      "label": "Upper deviation (mm)",
      "value": 0.01,
      "min": -1000000,
      "max": 1000000000,
      "integer": false
    },
    {
      "id": "m",
      "label": "Measured diameter (mm)",
      "value": 9.99,
      "min": 0.000001,
      "max": 1000000000,
      "integer": false
    }
  ],
  "formula": "Lower = D + lo; upper = D + hi; distances to limits",
  "source": "Independent limit arithmetic"
}
,
{
  "id": "fit-deviations",
  "title": "Fit limits from signed hole and shaft deviations",
  "tools": [
    7,
    8,
    9,
    10
  ],
  "description": "Use signed deviations from your own verified drawing. The default numbers are an arithmetic example for a 25 mm hole and shaft, not an automatic ISO grade lookup.",
  "inputs": [
    {
      "id": "d",
      "label": "Nominal diameter (mm)",
      "value": 25,
      "min": 0.000001,
      "max": 1000000000,
      "integer": false
    },
    {
      "id": "hl",
      "label": "Hole lower deviation (mm)",
      "value": 0,
      "min": -1000000,
      "max": 1000000000,
      "integer": false
    },
    {
      "id": "hu",
      "label": "Hole upper deviation (mm)",
      "value": 0.021,
      "min": -1000000,
      "max": 1000000000,
      "integer": false
    },
    {
      "id": "sl",
      "label": "Shaft lower deviation (mm)",
      "value": -0.02,
      "min": -1000000,
      "max": 1000000000,
      "integer": false
    },
    {
      "id": "su",
      "label": "Shaft upper deviation (mm)",
      "value": -0.007,
      "min": -1000000,
      "max": 1000000000,
      "integer": false
    }
  ],
  "formula": "Hole and shaft limits = D + respective deviation; Cmin = HL − SU; Cmax = HU − SL",
  "source": "Independent arithmetic; compare the specified drawing."
},
{
  "id": "fractional-drill-match",
  "title": "Nearest fractional drill candidates",
  "tools": [
    6
  ],
  "description": "Compare the theoretical D−P cutting-tap estimate with mathematical fractional-inch increments. These are candidate sizes, not a manufacturer's stocked drill list or recommended cutting/forming tap sizes.",
  "inputs": [
    {
      "id": "d",
      "label": "Major diameter (mm)",
      "value": 10,
      "min": 0.000001,
      "max": 1000000000,
      "integer": false
    },
    {
      "id": "p",
      "label": "Pitch (mm)",
      "value": 1.5,
      "min": 0.000001,
      "max": 1000000000,
      "integer": false
    },
    {
      "id": "n",
      "label": "Fraction denominator",
      "value": 64,
      "min": 1,
      "max": 1024,
      "integer": true
    }
  ],
  "formula": "Target = D − P; bracket by adjacent fractions with denominator n",
  "source": "Independent arithmetic; exact inch = 25.4 mm."
}
];
function compute(m,o){const r=[],put=(label,value,unit="")=>{if(!Number.isFinite(value))throw Error("Non-finite result");r.push({label,value,unit})},fail=s=>{throw Error(s)},pi=Math.PI;
switch(m){
case "three-wire":{const k=Math.sqrt(3)*o.p/2;if(o.w<.505182*o.p||o.w>1.010363*o.p)fail("Wire outside ideal 60° geometric range; verify actual thread form.");let e=o.m-3*o.w+k;if(e<=0)fail("Non-positive inferred pitch diameter");put("Ideal over-wire reading",o.e+3*o.w-k,"mm");put("Inferred pitch diameter",e,"mm");put("Theoretical best-size wire",o.p/Math.sqrt(3),"mm");break}
case "hole-shaft-basis":if(o.s>=o.d)fail("Shaft lower limit must be positive");put("H lower",o.d,"mm");put("H upper",o.d+o.h,"mm");put("h lower",o.d-o.s,"mm");put("h upper",o.d,"mm");put("Minimum clearance",0,"mm");put("Maximum clearance",o.h+o.s,"mm");break;
case "reverse-feed":put("Cutting speed",pi*o.d*o.n/1000,"m/min");put("Feed per tooth/revolution",o.vf/(o.n*o.z),"mm");break;
case "radial-thinning":{if(o.ae>o.d)fail("Engagement exceeds diameter");let q=o.ae/o.d,k=q>=.5?1:2*Math.sqrt(q*(1-q));put("Engagement fraction",100*q,"%");put("Thickness factor",k);put("Ideal maximum chip thickness",o.fz*k,"mm");put("Mathematical feed for supplied target",o.target/k,"mm/tooth");break}
case "ball-effective":if(o.ap>o.d/2)fail("Depth exceeds ball radius");put("Effective diameter",2*Math.sqrt(o.ap*(o.d-o.ap)),"mm");break;
case "power-torque":{let p=o.q*o.kc/60000;put("Net cutting power",p,"kW");put("Estimated input power",p/o.eff,"kW");put("Net cutting torque",p*1000/(2*pi*o.n/60),"N·m");break}
case "circle-reverse":{let bx=o.x2-o.x1,by=o.y2-o.y1,cx=o.x3-o.x1,cy=o.y3-o.y1,det=2*(bx*cy-by*cx),scale=Math.max(bx*bx+by*by,cx*cx+cy*cy);if(scale===0||Math.abs(det)<=1e-10*scale)fail("Coincident or nearly collinear points");let b=bx*bx+by*by,c=cx*cx+cy*cy,x=(b*cy-c*by)/det,y=(bx*c-cx*b)/det;put("Center X",o.x1+x,"mm");put("Center Y",o.y1+y,"mm");put("Pitch circle diameter",2*Math.hypot(x,y),"mm");break}
case "taper-reference":{let d=o.d+o.x/o.ratio;if(d<=0)fail("Diameter must remain positive");put("Diameter at supplied plane",d,"mm");put("Half angle",Math.atan(1/(2*o.ratio))*180/pi,"°");break}
case "stack-three":{let c=o.a+o.b+o.c,w=o.ta+o.tb+o.tc;put("Nominal chain",c,"mm");put("Worst-case lower",c-w,"mm");put("Worst-case upper",c+w,"mm");put("RSS half-width",Math.hypot(o.ta,o.tb,o.tc),"mm");break}
case "fraction-to-decimal":put("Decimal inches",o.a/o.b,"in");put("Millimeters",o.a/o.b*25.4,"mm");break;
case "imperial-to-metric":put("Metric value",o.x*[25.4,.3048,16.387064][o.kind],["mm","m/min","cm³"][o.kind]);break;
case "hardness-interpolation":if(o.x1<=o.x0)fail("Source point B must exceed point A");if(o.y1<=o.y0)fail("Use increasing paired hardness measurements");if(o.x<o.x0||o.x>o.x1)fail("Outside supplied calibration interval; no extrapolation");put("Interpolated target-scale value",o.y0+(o.x-o.x0)*(o.y1-o.y0)/(o.x1-o.x0));break;
case "thread-limit-check":{let lo=o.d+o.lo,hi=o.d+o.hi;if(lo<=0||o.lo>o.hi)fail("Invalid diameter limits");put("Lower limit",lo,"mm");put("Upper limit",hi,"mm");put("Measured minus lower limit",o.m-lo,"mm");put("Upper limit minus measured",hi-o.m,"mm");break}
case "fit-deviations":{if(o.hl>o.hu||o.sl>o.su||o.d+o.hl<=0||o.d+o.sl<=0)fail("Invalid limits or deviation order");put("Hole lower",o.d+o.hl,"mm");put("Hole upper",o.d+o.hu,"mm");put("Shaft lower",o.d+o.sl,"mm");put("Shaft upper",o.d+o.su,"mm");put("Minimum signed clearance",o.hl-o.su,"mm");put("Maximum signed clearance",o.hu-o.sl,"mm");break}
case "fractional-drill-match":{if(o.d<=o.p)fail("Diameter must exceed pitch");const t=o.d-o.p,k=t/25.4*o.n,lower=Math.floor(k)/o.n,upper=Math.ceil(k)/o.n;if(lower<=0)fail("Target smaller than available positive fraction; choose a finer denominator.");put("Theoretical cutting tap estimate",t,"mm");put("Lower fractional candidate",lower,"in");put("Upper fractional candidate",upper,"in");put("Lower candidate minus target",lower*25.4-t,"mm");put("Upper candidate minus target",upper*25.4-t,"mm");break}
default:fail("Unknown mode")}
return r}
export function runAdvanced(s,raw){const o={};for(const f of s.inputs){const a=raw[f.id];if(a===undefined||a===null||String(a).trim()==="")throw Error(f.label+" is required");let v=Number(a);if(!Number.isFinite(v)||v<f.min||v>f.max||f.integer&&!Number.isInteger(v))throw Error("Invalid "+f.label);o[f.id]=v}return compute(s.id,o)}
