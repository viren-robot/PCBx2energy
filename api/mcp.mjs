import { createRequire } from "node:module";
// \0rolldown/runtime.js
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod, mod.exports), cb = null), mod.exports);
var __copyProps = (to, from, except, desc) => {
	if (from && typeof from === "object" || typeof from === "function") for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
		key = keys[i];
		if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
			get: ((k) => from[k]).bind(null, key),
			enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
		});
	}
	return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
	value: mod,
	enumerable: true
}) : target, mod));
var __require = /* #__PURE__ */ (() => createRequire(import.meta.url))();
// src/footprints_kicad.ts
const KICAD_FOOTPRINTS = [
	{
		"id": "microSD_Hirose_DM3AT",
		"description": "microSD card socket, push-push, Hirose DM3AT-SF-PEJM5. SD-mode pins: 1=DAT2 2=CD/DAT3 3=CMD 4=VDD 5=CLK 6=VSS 7=DAT0 8=DAT1; pads 9 and 10 are the card-detect switch contacts; SH = shield (connect to GND). For SPI mode: CS=2 MOSI=3 SCK=5 MISO=7. [from KiCad microSD_HC_Hirose_DM3AT-SF-PEJM5] Pin functions: 1=DAT2, 2=DAT3/CD, 3=CMD, 4=VDD, 5=CLK, 6=VSS, 7=DAT0, 8=DAT1, 9=DET, SH=SHIELD.",
		"mount": "smd",
		"pads": [
			{
				"pin": "1",
				"x": 2.775,
				"y": 10.675,
				"w": .7,
				"h": 1.2,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "2",
				"x": 1.675,
				"y": 10.675,
				"w": .7,
				"h": 1.2,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "3",
				"x": .575,
				"y": 10.675,
				"w": .7,
				"h": 1.2,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "4",
				"x": -.525,
				"y": 10.675,
				"w": .7,
				"h": 1.2,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "5",
				"x": -1.625,
				"y": 10.675,
				"w": .7,
				"h": 1.2,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "6",
				"x": -2.725,
				"y": 10.675,
				"w": .7,
				"h": 1.2,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "7",
				"x": -3.825,
				"y": 10.675,
				"w": .7,
				"h": 1.2,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "8",
				"x": -4.925,
				"y": 10.675,
				"w": .7,
				"h": 1.2,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "9",
				"x": -5.875,
				"y": 10.675,
				"w": .7,
				"h": 1.2,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "10",
				"x": -6.825,
				"y": .175,
				"w": 1,
				"h": .8,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "SH",
				"x": -6.825,
				"y": 6.375,
				"w": 1,
				"h": 1.2,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "SH",
				"x": -6.825,
				"y": -3.975,
				"w": 1,
				"h": 2.8,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "SH",
				"x": 4.325,
				"y": 10.675,
				"w": 1,
				"h": 1.2,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "SH",
				"x": 6.675,
				"y": -4.425,
				"w": 1.3,
				"h": 1.9,
				"shape": "rect",
				"type": "smd"
			}
		],
		"body": {
			"w": 13.85,
			"h": 21.55,
			"z": 1.8,
			"kind": "box",
			"color": 11579572
		},
		"courtyard": {
			"w": 15.7,
			"h": 17.7,
			"cx": .03,
			"cy": 2.92
		},
		"edge": "bottom",
		"bridgedPins": ["SH"],
		"aliases": {
			"DAT2": "1",
			"CD": "2",
			"DAT3": "2",
			"CS": "2",
			"CMD": "3",
			"MOSI": "3",
			"VDD": "4",
			"VCC": "4",
			"3V3": "4",
			"CLK": "5",
			"SCK": "5",
			"VSS": "6",
			"GND": "6",
			"DAT0": "7",
			"MISO": "7",
			"DAT1": "8",
			"DET": "9",
			"SHIELD": "SH"
		}
	},
	{
		"id": "microSD_Wuerth_693072010801",
		"description": "microSD card socket (Wuerth 693072010801, hinged/push-pull). SD-mode pins: 1=DAT2 2=CD/DAT3 3=CMD 4=VDD 5=CLK 6=VSS 7=DAT0 8=DAT1; other pads are the card-detect switch and shield. SPI mode: CS=2 MOSI=3 SCK=5 MISO=7. [from KiCad microSD_HC_Wuerth_693072010801]",
		"mount": "smd",
		"pads": [
			{
				"pin": "1",
				"x": -3.2,
				"y": 2.7,
				"w": .8,
				"h": 1.5,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "2",
				"x": -2.1,
				"y": 2.7,
				"w": .8,
				"h": 1.5,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "3",
				"x": -1,
				"y": 2.7,
				"w": .8,
				"h": 1.5,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "4",
				"x": .1,
				"y": 2.7,
				"w": .8,
				"h": 1.5,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "5",
				"x": 1.2,
				"y": 2.7,
				"w": .8,
				"h": 1.5,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "6",
				"x": 2.3,
				"y": 2.7,
				"w": .8,
				"h": 1.5,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "7",
				"x": 3.4,
				"y": 2.7,
				"w": .8,
				"h": 1.5,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "8",
				"x": 4.5,
				"y": 2.7,
				"w": .8,
				"h": 1.5,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "SH",
				"x": -6.875,
				"y": 5.3,
				"w": 1.45,
				"h": 2,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "SH",
				"x": -6.875,
				"y": -3,
				"w": 1.45,
				"h": 2,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "SH",
				"x": 6.875,
				"y": 5.3,
				"w": 1.45,
				"h": 2,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "SH",
				"x": 6.875,
				"y": -3,
				"w": 1.45,
				"h": 2,
				"shape": "rect",
				"type": "smd"
			}
		],
		"body": {
			"w": 13.6,
			"h": 13.7,
			"z": 1.8,
			"kind": "box",
			"color": 11579572
		},
		"courtyard": {
			"w": 16.16,
			"h": 14.7
		},
		"edge": "bottom",
		"bridgedPins": ["SH"],
		"aliases": {
			"DAT2": "1",
			"CD": "2",
			"DAT3": "2",
			"CS": "2",
			"CMD": "3",
			"MOSI": "3",
			"VDD": "4",
			"VCC": "4",
			"3V3": "4",
			"CLK": "5",
			"SCK": "5",
			"VSS": "6",
			"GND": "6",
			"DAT0": "7",
			"MISO": "7",
			"DAT1": "8"
		}
	},
	{
		"id": "SD_Hirose_DM1AA",
		"description": "Full-size SD card socket (Hirose DM1AA-SF-PEJ82). SD-mode pins: 1=CD/DAT3 2=CMD 3=VSS 4=VDD 5=CLK 6=VSS 7=DAT0 8=DAT1 9=DAT2; other pads are card-detect/write-protect switches and shield. SPI mode: CS=1 MOSI=2 SCK=5 MISO=7. [from KiCad SD_Hirose_DM1AA_SF_PEJ82] Pin functions: 1=CD/DAT3, 2=CMD, 4=VDD, 5=CLK, 7=DAT0, 8=DAT1, 9=DAT2, SH=SHELL, VSS (several pads, one pin).",
		"mount": "smd",
		"pads": [
			{
				"pin": "MP",
				"x": -11.9,
				"y": 12.75,
				"w": 1.3,
				"h": 1.3,
				"shape": "circle",
				"type": "npth",
				"drill": 1.3
			},
			{
				"pin": "MP",
				"x": 10.5,
				"y": 12.75,
				"w": 1.3,
				"h": 1.3,
				"shape": "circle",
				"type": "npth",
				"drill": 1.3
			},
			{
				"pin": "1",
				"x": 6.075,
				"y": 14.95,
				"w": 1.1,
				"h": 2,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "2",
				"x": 3.575,
				"y": 14.95,
				"w": 1.1,
				"h": 2,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "VSS",
				"x": 1.075,
				"y": 14.95,
				"w": 1.1,
				"h": 2,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "4",
				"x": -1.425,
				"y": 14.95,
				"w": 1.1,
				"h": 2,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "5",
				"x": -3.925,
				"y": 14.95,
				"w": 1.1,
				"h": 2,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "VSS",
				"x": -6.425,
				"y": 14.95,
				"w": 1.1,
				"h": 2,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "7",
				"x": -8.85,
				"y": 14.95,
				"w": 1.1,
				"h": 2,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "8",
				"x": -10.55,
				"y": 14.95,
				"w": 1.1,
				"h": 2,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "9",
				"x": 8.575,
				"y": 14.95,
				"w": 1.1,
				"h": 2,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "CP",
				"x": -13.6,
				"y": 3.55,
				"w": 2,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "SH",
				"x": -14.5,
				"y": 8.2,
				"w": 2,
				"h": 2,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "SH",
				"x": -14.5,
				"y": -10.45,
				"w": 2,
				"h": 2,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "SH",
				"x": 14.5,
				"y": 8.2,
				"w": 2,
				"h": 2,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "SH",
				"x": 14.5,
				"y": -10.45,
				"w": 2,
				"h": 2,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "SW",
				"x": -13.6,
				"y": -8,
				"w": 2,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "WP",
				"x": -13.6,
				"y": -5.4,
				"w": 2,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			}
		],
		"body": {
			"w": 28,
			"h": 30.5,
			"z": 2.2,
			"kind": "box",
			"color": 11579572
		},
		"courtyard": {
			"w": 32,
			"h": 32.2,
			"cy": .35
		},
		"edge": "bottom",
		"bridgedPins": ["SH", "VSS"],
		"aliases": {
			"CD": "1",
			"DAT3": "1",
			"CS": "1",
			"CMD": "2",
			"MOSI": "2",
			"VDD": "4",
			"VCC": "4",
			"3V3": "4",
			"CLK": "5",
			"SCK": "5",
			"DAT0": "7",
			"MISO": "7",
			"DAT1": "8",
			"DAT2": "9",
			"SHELL": "SH"
		}
	},
	{
		"id": "RJ45_Hanrun_HR911105A",
		"description": "RJ45 MagJack with integrated Ethernet magnetics and 2 LEDs (Hanrun HR911105A, 10/100). Pins 1..8 per datasheet: 1=TD+ 2=TD- 3=RD+ 4=CT(TX centre tap) 5=CT(RX centre tap) 6=RD- 7=NC 8=GND(chassis); LED pads are the remaining numbered pins. Check the datasheet for the exact pad function list. [from KiCad RJ45_Hanrun_HR911105A_Horizontal] Pin functions: 1=TD+, 2=TD-, 3=RD+, 4=TCT, 5=RCT, 6=RD-.",
		"mount": "tht",
		"pads": [
			{
				"pin": "MP",
				"x": -5.715,
				"y": .25,
				"w": 3.25,
				"h": 3.25,
				"shape": "circle",
				"type": "npth",
				"drill": 3.25
			},
			{
				"pin": "MP",
				"x": 5.715,
				"y": .25,
				"w": 3.25,
				"h": 3.25,
				"shape": "circle",
				"type": "npth",
				"drill": 3.25
			},
			{
				"pin": "1",
				"x": -4.44,
				"y": 6.61,
				"w": 1.5,
				"h": 1.5,
				"shape": "rect",
				"type": "tht",
				"drill": .89
			},
			{
				"pin": "2",
				"x": -3.18,
				"y": 9.15,
				"w": 1.5,
				"h": 1.5,
				"shape": "circle",
				"type": "tht",
				"drill": .89
			},
			{
				"pin": "3",
				"x": -1.9,
				"y": 6.61,
				"w": 1.5,
				"h": 1.5,
				"shape": "circle",
				"type": "tht",
				"drill": .89
			},
			{
				"pin": "4",
				"x": -.64,
				"y": 9.15,
				"w": 1.5,
				"h": 1.5,
				"shape": "circle",
				"type": "tht",
				"drill": .89
			},
			{
				"pin": "5",
				"x": .64,
				"y": 6.61,
				"w": 1.5,
				"h": 1.5,
				"shape": "circle",
				"type": "tht",
				"drill": .89
			},
			{
				"pin": "6",
				"x": 1.9,
				"y": 9.15,
				"w": 1.5,
				"h": 1.5,
				"shape": "circle",
				"type": "tht",
				"drill": .89
			},
			{
				"pin": "7",
				"x": 3.18,
				"y": 6.61,
				"w": 1.5,
				"h": 1.5,
				"shape": "circle",
				"type": "tht",
				"drill": .89
			},
			{
				"pin": "8",
				"x": 4.44,
				"y": 9.15,
				"w": 1.5,
				"h": 1.5,
				"shape": "circle",
				"type": "tht",
				"drill": .89
			},
			{
				"pin": "9",
				"x": -6.625,
				"y": -4.65,
				"w": 1.5,
				"h": 1.5,
				"shape": "circle",
				"type": "tht",
				"drill": 1.02
			},
			{
				"pin": "10",
				"x": -4.085,
				"y": -4.65,
				"w": 1.5,
				"h": 1.5,
				"shape": "circle",
				"type": "tht",
				"drill": 1.02
			},
			{
				"pin": "11",
				"x": 4.085,
				"y": -4.65,
				"w": 1.5,
				"h": 1.5,
				"shape": "circle",
				"type": "tht",
				"drill": 1.02
			},
			{
				"pin": "12",
				"x": 6.625,
				"y": -4.65,
				"w": 1.5,
				"h": 1.5,
				"shape": "circle",
				"type": "tht",
				"drill": 1.02
			},
			{
				"pin": "SH",
				"x": -7.745,
				"y": 3.3,
				"w": 2.5,
				"h": 2.5,
				"shape": "circle",
				"type": "tht",
				"drill": 1.63
			},
			{
				"pin": "SH",
				"x": 7.745,
				"y": 3.3,
				"w": 2.5,
				"h": 2.5,
				"shape": "circle",
				"type": "tht",
				"drill": 1.63
			}
		],
		"body": {
			"w": 16.04,
			"h": 21.3,
			"z": 13.5,
			"kind": "box",
			"color": 9474196
		},
		"courtyard": {
			"w": 19,
			"h": 22.3
		},
		"edge": "bottom",
		"bridgedPins": ["SH"],
		"aliases": {
			"TD+": "1",
			"TD-": "2",
			"RD+": "3",
			"TCT": "4",
			"RCT": "5",
			"RD-": "6"
		}
	},
	{
		"id": "RJ45_Amphenol_54602",
		"description": "Plain RJ45 jack (no magnetics, Amphenol 54602-x08), 8 pins at 1.02mm staggered + shield. Pins 1..8 follow the T568 contact order. For Ethernet use a MagJack instead. [from KiCad RJ45_Amphenol_54602-x08_Horizontal] Pin functions: .",
		"mount": "tht",
		"pads": [
			{
				"pin": "MP",
				"x": -5.715,
				"y": -1.25,
				"w": 3.2,
				"h": 3.2,
				"shape": "circle",
				"type": "npth",
				"drill": 3.2
			},
			{
				"pin": "MP",
				"x": 5.715,
				"y": -1.25,
				"w": 3.2,
				"h": 3.2,
				"shape": "circle",
				"type": "npth",
				"drill": 3.2
			},
			{
				"pin": "1",
				"x": -4.445,
				"y": 5.1,
				"w": 1.5,
				"h": 1.5,
				"shape": "rect",
				"type": "tht",
				"drill": .76
			},
			{
				"pin": "2",
				"x": -3.175,
				"y": 7.64,
				"w": 1.5,
				"h": 1.5,
				"shape": "circle",
				"type": "tht",
				"drill": .76
			},
			{
				"pin": "3",
				"x": -1.905,
				"y": 5.1,
				"w": 1.5,
				"h": 1.5,
				"shape": "circle",
				"type": "tht",
				"drill": .76
			},
			{
				"pin": "4",
				"x": -.635,
				"y": 7.64,
				"w": 1.5,
				"h": 1.5,
				"shape": "circle",
				"type": "tht",
				"drill": .76
			},
			{
				"pin": "5",
				"x": .635,
				"y": 5.1,
				"w": 1.5,
				"h": 1.5,
				"shape": "circle",
				"type": "tht",
				"drill": .76
			},
			{
				"pin": "6",
				"x": 1.905,
				"y": 7.64,
				"w": 1.5,
				"h": 1.5,
				"shape": "circle",
				"type": "tht",
				"drill": .76
			},
			{
				"pin": "7",
				"x": 3.175,
				"y": 5.1,
				"w": 1.5,
				"h": 1.5,
				"shape": "circle",
				"type": "tht",
				"drill": .76
			},
			{
				"pin": "8",
				"x": 4.445,
				"y": 7.64,
				"w": 1.5,
				"h": 1.5,
				"shape": "circle",
				"type": "tht",
				"drill": .76
			}
		],
		"body": {
			"w": 15.3,
			"h": 17.74,
			"z": 13.5,
			"kind": "box",
			"color": 9474196
		},
		"courtyard": {
			"w": 16.31,
			"h": 18.74
		},
		"edge": "bottom"
	},
	{
		"id": "RJ45_HALO_HFJ11",
		"description": "RJ45 MagJack with magnetics and LEDs (HALO HFJ11-x2450E, 10/100/1000-class). Check the datasheet for pad functions. [from KiCad RJ45_HALO_HFJ11-x2450E-LxxRL_Horizontal] Pin functions: 1=TD+, 2=TD-, 3=RD+, 4=TCT, 5=RCT, 6=RD-.",
		"mount": "tht",
		"pads": [
			{
				"pin": "MP",
				"x": -5.715,
				"y": .105,
				"w": 3.25,
				"h": 3.25,
				"shape": "circle",
				"type": "npth",
				"drill": 3.25
			},
			{
				"pin": "MP",
				"x": 5.715,
				"y": .105,
				"w": 3.25,
				"h": 3.25,
				"shape": "circle",
				"type": "npth",
				"drill": 3.25
			},
			{
				"pin": "1",
				"x": -4.445,
				"y": 6.455,
				"w": 1.8,
				"h": 1.8,
				"shape": "rect",
				"type": "tht",
				"drill": .89
			},
			{
				"pin": "2",
				"x": -3.175,
				"y": 8.995,
				"w": 1.8,
				"h": 1.8,
				"shape": "circle",
				"type": "tht",
				"drill": .89
			},
			{
				"pin": "3",
				"x": -1.905,
				"y": 6.455,
				"w": 1.8,
				"h": 1.8,
				"shape": "circle",
				"type": "tht",
				"drill": .89
			},
			{
				"pin": "4",
				"x": -.635,
				"y": 8.995,
				"w": 1.8,
				"h": 1.8,
				"shape": "circle",
				"type": "tht",
				"drill": .89
			},
			{
				"pin": "5",
				"x": .635,
				"y": 6.455,
				"w": 1.8,
				"h": 1.8,
				"shape": "circle",
				"type": "tht",
				"drill": .89
			},
			{
				"pin": "6",
				"x": 1.905,
				"y": 8.995,
				"w": 1.8,
				"h": 1.8,
				"shape": "circle",
				"type": "tht",
				"drill": .89
			},
			{
				"pin": "7",
				"x": 3.175,
				"y": 6.455,
				"w": 1.8,
				"h": 1.8,
				"shape": "circle",
				"type": "tht",
				"drill": .89
			},
			{
				"pin": "8",
				"x": 4.445,
				"y": 8.995,
				"w": 1.8,
				"h": 1.8,
				"shape": "circle",
				"type": "tht",
				"drill": .89
			},
			{
				"pin": "9",
				"x": -6.63,
				"y": -3.955,
				"w": 2,
				"h": 2,
				"shape": "circle",
				"type": "tht",
				"drill": 1.02
			},
			{
				"pin": "10",
				"x": -4.09,
				"y": -3.955,
				"w": 2,
				"h": 2,
				"shape": "circle",
				"type": "tht",
				"drill": 1.02
			},
			{
				"pin": "11",
				"x": 4.09,
				"y": -3.955,
				"w": 2,
				"h": 2,
				"shape": "circle",
				"type": "tht",
				"drill": 1.02
			},
			{
				"pin": "12",
				"x": 6.63,
				"y": -3.955,
				"w": 2,
				"h": 2,
				"shape": "circle",
				"type": "tht",
				"drill": 1.02
			},
			{
				"pin": "SH",
				"x": -7.745,
				"y": 3.155,
				"w": 3,
				"h": 3,
				"shape": "circle",
				"type": "tht",
				"drill": 1.6
			},
			{
				"pin": "SH",
				"x": 7.745,
				"y": 3.155,
				"w": 3,
				"h": 3,
				"shape": "circle",
				"type": "tht",
				"drill": 1.6
			}
		],
		"body": {
			"w": 15.88,
			"h": 21.59,
			"z": 13.5,
			"kind": "box",
			"color": 9474196
		},
		"courtyard": {
			"w": 19.49,
			"h": 22.59
		},
		"edge": "bottom",
		"bridgedPins": ["SH"],
		"aliases": {
			"TD+": "1",
			"TD-": "2",
			"RD+": "3",
			"TCT": "4",
			"RCT": "5",
			"RD-": "6"
		}
	},
	{
		"id": "HDMI_A_Amphenol_10029449",
		"description": "HDMI type A receptacle, right-angle SMD (Amphenol 10029449). Pins 1..19: 1=D2+ 2=D2_SH 3=D2- 4=D1+ 5=D1_SH 6=D1- 7=D0+ 8=D0_SH 9=D0- 10=CLK+ 11=CLK_SH 12=CLK- 13=CEC 14=NC 15=SCL 16=SDA 17=GND 18=+5V 19=HPD; shield pads named per datasheet. Route TMDS pairs as 100-ohm differential. [from KiCad HDMI_A_Amphenol_10029449-x01xLF_Horizontal] Pin functions: 1=D2+, 2=D2S, 3=D2-, 4=D1+, 5=D1S, 6=D1-, 7=D0+, 8=D0S, 9=D0-, 10=CK+, 11=CKS, 12=CK-, 13=CEC, 14=UTILITY, 15=SCL, 16=SDA, 17=GND, 18=+5V, 19=HPD.",
		"mount": "smd",
		"pads": [
			{
				"pin": "1",
				"x": 4.75,
				"y": 5,
				"w": .3,
				"h": 1.9,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "2",
				"x": 4.25,
				"y": 5,
				"w": .3,
				"h": 1.9,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "3",
				"x": 3.75,
				"y": 5,
				"w": .3,
				"h": 1.9,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "4",
				"x": 3.25,
				"y": 5,
				"w": .3,
				"h": 1.9,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "5",
				"x": 2.75,
				"y": 5,
				"w": .3,
				"h": 1.9,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "6",
				"x": 2.25,
				"y": 5,
				"w": .3,
				"h": 1.9,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "7",
				"x": 1.75,
				"y": 5,
				"w": .3,
				"h": 1.9,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "8",
				"x": 1.25,
				"y": 5,
				"w": .3,
				"h": 1.9,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "9",
				"x": .75,
				"y": 5,
				"w": .3,
				"h": 1.9,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "10",
				"x": .25,
				"y": 5,
				"w": .3,
				"h": 1.9,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "11",
				"x": -.25,
				"y": 5,
				"w": .3,
				"h": 1.9,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "12",
				"x": -.75,
				"y": 5,
				"w": .3,
				"h": 1.9,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "13",
				"x": -1.25,
				"y": 5,
				"w": .3,
				"h": 1.9,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "14",
				"x": -1.75,
				"y": 5,
				"w": .3,
				"h": 1.9,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "15",
				"x": -2.25,
				"y": 5,
				"w": .3,
				"h": 1.9,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "16",
				"x": -2.75,
				"y": 5,
				"w": .3,
				"h": 1.9,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "17",
				"x": -3.25,
				"y": 5,
				"w": .3,
				"h": 1.9,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "18",
				"x": -3.75,
				"y": 5,
				"w": .3,
				"h": 1.9,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "19",
				"x": -4.25,
				"y": 5,
				"w": .3,
				"h": 1.9,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "SH",
				"x": -7.85,
				"y": -.9,
				"w": 1.8,
				"h": 1.8,
				"shape": "circle",
				"type": "tht",
				"drill": 1.3
			},
			{
				"pin": "SH",
				"x": -7.25,
				"y": 4,
				"w": 1.8,
				"h": 1.8,
				"shape": "circle",
				"type": "tht",
				"drill": 1.3
			},
			{
				"pin": "SH",
				"x": 7.25,
				"y": 4,
				"w": 1.8,
				"h": 1.8,
				"shape": "circle",
				"type": "tht",
				"drill": 1.3
			},
			{
				"pin": "SH",
				"x": 7.85,
				"y": -.9,
				"w": 1.8,
				"h": 1.8,
				"shape": "circle",
				"type": "tht",
				"drill": 1.3
			}
		],
		"body": {
			"w": 15,
			"h": 9,
			"z": 6.5,
			"kind": "box",
			"color": 10526884
		},
		"courtyard": {
			"w": 18.5,
			"h": 11.45,
			"cy": .725
		},
		"edge": "bottom",
		"bridgedPins": ["SH"],
		"aliases": {
			"D2+": "1",
			"D2-": "3",
			"D1+": "4",
			"D1-": "6",
			"D0+": "7",
			"D0-": "9",
			"CLK+": "10",
			"CLK-": "12",
			"CEC": "13",
			"SCL": "15",
			"SDA": "16",
			"GND": "17",
			"5V": "18",
			"HPD": "19",
			"D2S": "2",
			"D1S": "5",
			"D0S": "8",
			"CK+": "10",
			"CKS": "11",
			"CK-": "12",
			"UTILITY": "14",
			"+5V": "18"
		}
	},
	{
		"id": "HDMI_A_Molex_208658",
		"description": "HDMI type A receptacle (Molex 208658-1001), same 19-pin HDMI pinout: 1=D2+ 3=D2- 4=D1+ 6=D1- 7=D0+ 9=D0- 10=CLK+ 12=CLK- 13=CEC 15=SCL 16=SDA 17=GND 18=+5V 19=HPD; shield-pins are the *_SH pins (2,5,8,11) and shell. [from KiCad HDMI_A_Molex_208658-1001_Horizontal] Pin functions: 1=D2+, 2=D2S, 3=D2-, 4=D1+, 5=D1S, 6=D1-, 7=D0+, 8=D0S, 9=D0-, 10=CK+, 11=CKS, 12=CK-, 13=CEC, 14=UTILITY, 15=SCL, 16=SDA, 17=GND, 18=+5V, 19=HPD.",
		"mount": "smd",
		"pads": [
			{
				"pin": "1",
				"x": -5.235,
				"y": 4.5,
				"w": 2.6,
				"h": .3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "2",
				"x": -5.235,
				"y": 4,
				"w": 2.6,
				"h": .3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "3",
				"x": -5.235,
				"y": 3.5,
				"w": 2.6,
				"h": .3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "4",
				"x": -5.235,
				"y": 3,
				"w": 2.6,
				"h": .3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "5",
				"x": -5.235,
				"y": 2.5,
				"w": 2.6,
				"h": .3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "6",
				"x": -5.235,
				"y": 2,
				"w": 2.6,
				"h": .3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "7",
				"x": -5.235,
				"y": 1.5,
				"w": 2.6,
				"h": .3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "8",
				"x": -5.235,
				"y": 1,
				"w": 2.6,
				"h": .3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "9",
				"x": -5.235,
				"y": .5,
				"w": 2.6,
				"h": .3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "10",
				"x": -5.235,
				"y": -0,
				"w": 2.6,
				"h": .3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "11",
				"x": -5.235,
				"y": -.5,
				"w": 2.6,
				"h": .3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "12",
				"x": -5.235,
				"y": -1,
				"w": 2.6,
				"h": .3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "13",
				"x": -5.235,
				"y": -1.5,
				"w": 2.6,
				"h": .3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "14",
				"x": -5.235,
				"y": -2,
				"w": 2.6,
				"h": .3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "15",
				"x": -5.235,
				"y": -2.5,
				"w": 2.6,
				"h": .3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "16",
				"x": -5.235,
				"y": -3,
				"w": 2.6,
				"h": .3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "17",
				"x": -5.235,
				"y": -3.5,
				"w": 2.6,
				"h": .3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "18",
				"x": -5.235,
				"y": -4,
				"w": 2.6,
				"h": .3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "19",
				"x": -5.235,
				"y": -4.5,
				"w": 2.6,
				"h": .3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "SH",
				"x": -4.475,
				"y": 7.25,
				"w": 3.3,
				"h": 1.5,
				"shape": "oval",
				"type": "tht",
				"slot": {
					"w": 2.7,
					"h": .9
				}
			},
			{
				"pin": "SH",
				"x": -4.475,
				"y": -7.25,
				"w": 3.3,
				"h": 1.5,
				"shape": "oval",
				"type": "tht",
				"slot": {
					"w": 2.7,
					"h": .9
				}
			},
			{
				"pin": "SH",
				"x": 1.485,
				"y": 7.25,
				"w": 2.3,
				"h": 1.5,
				"shape": "oval",
				"type": "tht",
				"slot": {
					"w": 1.7,
					"h": .9
				}
			},
			{
				"pin": "SH",
				"x": 1.485,
				"y": -7.25,
				"w": 2.3,
				"h": 1.5,
				"shape": "oval",
				"type": "tht",
				"slot": {
					"w": 1.7,
					"h": .9
				}
			}
		],
		"body": {
			"w": 12.15,
			"h": 15,
			"z": 6.5,
			"kind": "box",
			"color": 10526884
		},
		"courtyard": {
			"w": 13.62,
			"h": 17,
			"cx": -.23
		},
		"edge": "bottom",
		"bridgedPins": ["SH"],
		"aliases": {
			"D2+": "1",
			"D2-": "3",
			"D1+": "4",
			"D1-": "6",
			"D0+": "7",
			"D0-": "9",
			"CLK+": "10",
			"CLK-": "12",
			"CEC": "13",
			"SCL": "15",
			"SDA": "16",
			"GND": "17",
			"5V": "18",
			"HPD": "19",
			"D2S": "2",
			"D1S": "5",
			"D0S": "8",
			"CK+": "10",
			"CKS": "11",
			"CK-": "12",
			"UTILITY": "14",
			"+5V": "18"
		}
	},
	{
		"id": "FPC_0.5mm_6P",
		"description": "FPC/FFC ZIF connector, 0.5mm pitch, 6 contacts (Hirose FH12-6S-0.5SH). Pins 1..6; MP = mounting tabs (connect to GND). [from KiCad Hirose_FH12-6S-0.5SH_1x06-1MP_P0.50mm_Horizontal]",
		"mount": "smd",
		"pads": [
			{
				"pin": "1",
				"x": -1.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "2",
				"x": -.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "3",
				"x": -.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "4",
				"x": .25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "5",
				"x": .75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "6",
				"x": 1.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "MP",
				"x": -3.15,
				"y": .2,
				"w": 1.8,
				"h": 2.2,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "MP",
				"x": 3.15,
				"y": .2,
				"w": 1.8,
				"h": 2.2,
				"shape": "rect",
				"type": "smd"
			}
		],
		"body": {
			"w": 6.1,
			"h": 5.6,
			"z": 1,
			"kind": "box",
			"color": 15261896
		},
		"courtyard": {
			"w": 9.1,
			"h": 7.9,
			"cy": .65
		},
		"edge": "bottom",
		"bridgedPins": ["MP"]
	},
	{
		"id": "FPC_0.5mm_8P",
		"description": "FPC/FFC ZIF connector, 0.5mm pitch, 8 contacts (Hirose FH12-8S-0.5SH). Pins 1..8; MP = mounting tabs (connect to GND). [from KiCad Hirose_FH12-8S-0.5SH_1x08-1MP_P0.50mm_Horizontal]",
		"mount": "smd",
		"pads": [
			{
				"pin": "1",
				"x": -1.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "2",
				"x": -1.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "3",
				"x": -.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "4",
				"x": -.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "5",
				"x": .25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "6",
				"x": .75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "7",
				"x": 1.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "8",
				"x": 1.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "MP",
				"x": -3.65,
				"y": .2,
				"w": 1.8,
				"h": 2.2,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "MP",
				"x": 3.65,
				"y": .2,
				"w": 1.8,
				"h": 2.2,
				"shape": "rect",
				"type": "smd"
			}
		],
		"body": {
			"w": 7.1,
			"h": 5.6,
			"z": 1,
			"kind": "box",
			"color": 15261896
		},
		"courtyard": {
			"w": 10.1,
			"h": 7.9,
			"cy": .65
		},
		"edge": "bottom",
		"bridgedPins": ["MP"]
	},
	{
		"id": "FPC_0.5mm_10P",
		"description": "FPC/FFC ZIF connector, 0.5mm pitch, 10 contacts (Hirose FH12-10S-0.5SH). Pins 1..10; MP = mounting tabs (connect to GND). [from KiCad Hirose_FH12-10S-0.5SH_1x10-1MP_P0.50mm_Horizontal]",
		"mount": "smd",
		"pads": [
			{
				"pin": "1",
				"x": -2.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "2",
				"x": -1.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "3",
				"x": -1.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "4",
				"x": -.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "5",
				"x": -.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "6",
				"x": .25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "7",
				"x": .75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "8",
				"x": 1.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "9",
				"x": 1.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "10",
				"x": 2.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "MP",
				"x": -4.15,
				"y": .2,
				"w": 1.8,
				"h": 2.2,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "MP",
				"x": 4.15,
				"y": .2,
				"w": 1.8,
				"h": 2.2,
				"shape": "rect",
				"type": "smd"
			}
		],
		"body": {
			"w": 8.1,
			"h": 5.6,
			"z": 1,
			"kind": "box",
			"color": 15261896
		},
		"courtyard": {
			"w": 11.12,
			"h": 7.9,
			"cy": .65
		},
		"edge": "bottom",
		"bridgedPins": ["MP"]
	},
	{
		"id": "FPC_0.5mm_12P",
		"description": "FPC/FFC ZIF connector, 0.5mm pitch, 12 contacts (Hirose FH12-12S-0.5SH). Pins 1..12; MP = mounting tabs (connect to GND). [from KiCad Hirose_FH12-12S-0.5SH_1x12-1MP_P0.50mm_Horizontal]",
		"mount": "smd",
		"pads": [
			{
				"pin": "1",
				"x": -2.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "2",
				"x": -2.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "3",
				"x": -1.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "4",
				"x": -1.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "5",
				"x": -.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "6",
				"x": -.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "7",
				"x": .25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "8",
				"x": .75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "9",
				"x": 1.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "10",
				"x": 1.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "11",
				"x": 2.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "12",
				"x": 2.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "MP",
				"x": -4.65,
				"y": .2,
				"w": 1.8,
				"h": 2.2,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "MP",
				"x": 4.65,
				"y": .2,
				"w": 1.8,
				"h": 2.2,
				"shape": "rect",
				"type": "smd"
			}
		],
		"body": {
			"w": 9.1,
			"h": 5.6,
			"z": 1,
			"kind": "box",
			"color": 15261896
		},
		"courtyard": {
			"w": 12.12,
			"h": 7.9,
			"cy": .65
		},
		"edge": "bottom",
		"bridgedPins": ["MP"]
	},
	{
		"id": "FPC_0.5mm_14P",
		"description": "FPC/FFC ZIF connector, 0.5mm pitch, 14 contacts (Hirose FH12-14S-0.5SH). Pins 1..14; MP = mounting tabs (connect to GND). [from KiCad Hirose_FH12-14S-0.5SH_1x14-1MP_P0.50mm_Horizontal]",
		"mount": "smd",
		"pads": [
			{
				"pin": "1",
				"x": -3.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "2",
				"x": -2.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "3",
				"x": -2.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "4",
				"x": -1.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "5",
				"x": -1.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "6",
				"x": -.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "7",
				"x": -.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "8",
				"x": .25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "9",
				"x": .75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "10",
				"x": 1.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "11",
				"x": 1.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "12",
				"x": 2.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "13",
				"x": 2.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "14",
				"x": 3.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "MP",
				"x": -5.15,
				"y": .2,
				"w": 1.8,
				"h": 2.2,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "MP",
				"x": 5.15,
				"y": .2,
				"w": 1.8,
				"h": 2.2,
				"shape": "rect",
				"type": "smd"
			}
		],
		"body": {
			"w": 10.1,
			"h": 5.6,
			"z": 1,
			"kind": "box",
			"color": 15261896
		},
		"courtyard": {
			"w": 13.12,
			"h": 7.9,
			"cy": .65
		},
		"edge": "bottom",
		"bridgedPins": ["MP"]
	},
	{
		"id": "FPC_0.5mm_16P",
		"description": "FPC/FFC ZIF connector, 0.5mm pitch, 16 contacts (Hirose FH12-16S-0.5SH). Pins 1..16; MP = mounting tabs (connect to GND). [from KiCad Hirose_FH12-16S-0.5SH_1x16-1MP_P0.50mm_Horizontal]",
		"mount": "smd",
		"pads": [
			{
				"pin": "1",
				"x": -3.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "2",
				"x": -3.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "3",
				"x": -2.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "4",
				"x": -2.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "5",
				"x": -1.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "6",
				"x": -1.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "7",
				"x": -.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "8",
				"x": -.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "9",
				"x": .25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "10",
				"x": .75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "11",
				"x": 1.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "12",
				"x": 1.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "13",
				"x": 2.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "14",
				"x": 2.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "15",
				"x": 3.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "16",
				"x": 3.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "MP",
				"x": -5.65,
				"y": .2,
				"w": 1.8,
				"h": 2.2,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "MP",
				"x": 5.65,
				"y": .2,
				"w": 1.8,
				"h": 2.2,
				"shape": "rect",
				"type": "smd"
			}
		],
		"body": {
			"w": 11.1,
			"h": 5.6,
			"z": 1,
			"kind": "box",
			"color": 15261896
		},
		"courtyard": {
			"w": 14.1,
			"h": 7.9,
			"cy": .65
		},
		"edge": "bottom",
		"bridgedPins": ["MP"]
	},
	{
		"id": "FPC_0.5mm_20P",
		"description": "FPC/FFC ZIF connector, 0.5mm pitch, 20 contacts (Hirose FH12-20S-0.5SH). Pins 1..20; MP = mounting tabs (connect to GND). [from KiCad Hirose_FH12-20S-0.5SH_1x20-1MP_P0.50mm_Horizontal]",
		"mount": "smd",
		"pads": [
			{
				"pin": "1",
				"x": -4.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "2",
				"x": -4.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "3",
				"x": -3.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "4",
				"x": -3.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "5",
				"x": -2.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "6",
				"x": -2.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "7",
				"x": -1.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "8",
				"x": -1.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "9",
				"x": -.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "10",
				"x": -.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "11",
				"x": .25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "12",
				"x": .75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "13",
				"x": 1.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "14",
				"x": 1.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "15",
				"x": 2.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "16",
				"x": 2.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "17",
				"x": 3.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "18",
				"x": 3.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "19",
				"x": 4.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "20",
				"x": 4.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "MP",
				"x": -6.65,
				"y": .2,
				"w": 1.8,
				"h": 2.2,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "MP",
				"x": 6.65,
				"y": .2,
				"w": 1.8,
				"h": 2.2,
				"shape": "rect",
				"type": "smd"
			}
		],
		"body": {
			"w": 13.1,
			"h": 5.6,
			"z": 1,
			"kind": "box",
			"color": 15261896
		},
		"courtyard": {
			"w": 16.1,
			"h": 7.9,
			"cy": .65
		},
		"edge": "bottom",
		"bridgedPins": ["MP"]
	},
	{
		"id": "FPC_0.5mm_24P",
		"description": "FPC/FFC ZIF connector, 0.5mm pitch, 24 contacts (Hirose FH12-24S-0.5SH). Pins 1..24; MP = mounting tabs (connect to GND). [from KiCad Hirose_FH12-24S-0.5SH_1x24-1MP_P0.50mm_Horizontal]",
		"mount": "smd",
		"pads": [
			{
				"pin": "1",
				"x": -5.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "2",
				"x": -5.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "3",
				"x": -4.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "4",
				"x": -4.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "5",
				"x": -3.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "6",
				"x": -3.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "7",
				"x": -2.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "8",
				"x": -2.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "9",
				"x": -1.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "10",
				"x": -1.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "11",
				"x": -.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "12",
				"x": -.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "13",
				"x": .25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "14",
				"x": .75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "15",
				"x": 1.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "16",
				"x": 1.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "17",
				"x": 2.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "18",
				"x": 2.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "19",
				"x": 3.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "20",
				"x": 3.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "21",
				"x": 4.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "22",
				"x": 4.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "23",
				"x": 5.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "24",
				"x": 5.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "MP",
				"x": -7.65,
				"y": .2,
				"w": 1.8,
				"h": 2.2,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "MP",
				"x": 7.65,
				"y": .2,
				"w": 1.8,
				"h": 2.2,
				"shape": "rect",
				"type": "smd"
			}
		],
		"body": {
			"w": 15.1,
			"h": 5.6,
			"z": 1,
			"kind": "box",
			"color": 15261896
		},
		"courtyard": {
			"w": 18.1,
			"h": 7.9,
			"cy": .65
		},
		"edge": "bottom",
		"bridgedPins": ["MP"]
	},
	{
		"id": "FPC_0.5mm_30P",
		"description": "FPC/FFC ZIF connector, 0.5mm pitch, 30 contacts (Hirose FH12-30S-0.5SH). Pins 1..30; MP = mounting tabs (connect to GND). [from KiCad Hirose_FH12-30S-0.5SH_1x30-1MP_P0.50mm_Horizontal]",
		"mount": "smd",
		"pads": [
			{
				"pin": "1",
				"x": -7.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "2",
				"x": -6.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "3",
				"x": -6.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "4",
				"x": -5.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "5",
				"x": -5.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "6",
				"x": -4.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "7",
				"x": -4.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "8",
				"x": -3.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "9",
				"x": -3.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "10",
				"x": -2.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "11",
				"x": -2.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "12",
				"x": -1.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "13",
				"x": -1.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "14",
				"x": -.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "15",
				"x": -.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "16",
				"x": .25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "17",
				"x": .75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "18",
				"x": 1.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "19",
				"x": 1.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "20",
				"x": 2.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "21",
				"x": 2.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "22",
				"x": 3.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "23",
				"x": 3.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "24",
				"x": 4.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "25",
				"x": 4.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "26",
				"x": 5.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "27",
				"x": 5.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "28",
				"x": 6.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "29",
				"x": 6.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "30",
				"x": 7.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "MP",
				"x": -9.15,
				"y": .2,
				"w": 1.8,
				"h": 2.2,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "MP",
				"x": 9.15,
				"y": .2,
				"w": 1.8,
				"h": 2.2,
				"shape": "rect",
				"type": "smd"
			}
		],
		"body": {
			"w": 18.1,
			"h": 5.6,
			"z": 1,
			"kind": "box",
			"color": 15261896
		},
		"courtyard": {
			"w": 21.1,
			"h": 7.9,
			"cy": .65
		},
		"edge": "bottom",
		"bridgedPins": ["MP"]
	},
	{
		"id": "FPC_0.5mm_40P",
		"description": "FPC/FFC ZIF connector, 0.5mm pitch, 40 contacts (Hirose FH12-40S-0.5SH). Pins 1..40; MP = mounting tabs (connect to GND). [from KiCad Hirose_FH12-40S-0.5SH_1x40-1MP_P0.50mm_Horizontal]",
		"mount": "smd",
		"pads": [
			{
				"pin": "1",
				"x": -9.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "2",
				"x": -9.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "3",
				"x": -8.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "4",
				"x": -8.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "5",
				"x": -7.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "6",
				"x": -7.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "7",
				"x": -6.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "8",
				"x": -6.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "9",
				"x": -5.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "10",
				"x": -5.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "11",
				"x": -4.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "12",
				"x": -4.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "13",
				"x": -3.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "14",
				"x": -3.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "15",
				"x": -2.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "16",
				"x": -2.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "17",
				"x": -1.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "18",
				"x": -1.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "19",
				"x": -.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "20",
				"x": -.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "21",
				"x": .25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "22",
				"x": .75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "23",
				"x": 1.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "24",
				"x": 1.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "25",
				"x": 2.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "26",
				"x": 2.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "27",
				"x": 3.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "28",
				"x": 3.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "29",
				"x": 4.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "30",
				"x": 4.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "31",
				"x": 5.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "32",
				"x": 5.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "33",
				"x": 6.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "34",
				"x": 6.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "35",
				"x": 7.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "36",
				"x": 7.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "37",
				"x": 8.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "38",
				"x": 8.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "39",
				"x": 9.25,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "40",
				"x": 9.75,
				"y": 3.45,
				"w": .3,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "MP",
				"x": -11.65,
				"y": .2,
				"w": 1.8,
				"h": 2.2,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "MP",
				"x": 11.65,
				"y": .2,
				"w": 1.8,
				"h": 2.2,
				"shape": "rect",
				"type": "smd"
			}
		],
		"body": {
			"w": 23.1,
			"h": 5.6,
			"z": 1,
			"kind": "box",
			"color": 15261896
		},
		"courtyard": {
			"w": 26.1,
			"h": 7.9,
			"cy": .65
		},
		"edge": "bottom",
		"bridgedPins": ["MP"]
	},
	{
		"id": "FPC_1.0mm_4P",
		"description": "FPC/FFC ZIF connector, 1.0mm pitch, 4 contacts (Molex 200528-0040). Pins 1..4; MP = mounting tabs (connect to GND). [from KiCad Molex_200528-0040_1x04-1MP_P1.00mm_Horizontal]",
		"mount": "smd",
		"pads": [
			{
				"pin": "1",
				"x": -1.5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "2",
				"x": -.5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "3",
				"x": .5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "4",
				"x": 1.5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "MP",
				"x": -4.3,
				"y": -.225,
				"w": 2,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "MP",
				"x": 4.3,
				"y": -.225,
				"w": 2,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			}
		],
		"body": {
			"w": 9.2,
			"h": 5.25,
			"z": 2,
			"kind": "box",
			"color": 15261896
		},
		"courtyard": {
			"w": 11.6,
			"h": 6.6,
			"cy": .175
		},
		"edge": "bottom",
		"bridgedPins": ["MP"]
	},
	{
		"id": "FPC_1.0mm_6P",
		"description": "FPC/FFC ZIF connector, 1.0mm pitch, 6 contacts (Molex 200528-0060). Pins 1..6; MP = mounting tabs (connect to GND). [from KiCad Molex_200528-0060_1x06-1MP_P1.00mm_Horizontal]",
		"mount": "smd",
		"pads": [
			{
				"pin": "1",
				"x": -2.5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "2",
				"x": -1.5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "3",
				"x": -.5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "4",
				"x": .5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "5",
				"x": 1.5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "6",
				"x": 2.5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "MP",
				"x": -5.3,
				"y": -.225,
				"w": 2,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "MP",
				"x": 5.3,
				"y": -.225,
				"w": 2,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			}
		],
		"body": {
			"w": 11.2,
			"h": 5.25,
			"z": 2,
			"kind": "box",
			"color": 15261896
		},
		"courtyard": {
			"w": 13.6,
			"h": 6.6,
			"cy": .175
		},
		"edge": "bottom",
		"bridgedPins": ["MP"]
	},
	{
		"id": "FPC_1.0mm_8P",
		"description": "FPC/FFC ZIF connector, 1.0mm pitch, 8 contacts (Molex 200528-0080). Pins 1..8; MP = mounting tabs (connect to GND). [from KiCad Molex_200528-0080_1x08-1MP_P1.00mm_Horizontal]",
		"mount": "smd",
		"pads": [
			{
				"pin": "1",
				"x": -3.5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "2",
				"x": -2.5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "3",
				"x": -1.5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "4",
				"x": -.5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "5",
				"x": .5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "6",
				"x": 1.5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "7",
				"x": 2.5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "8",
				"x": 3.5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "MP",
				"x": -6.3,
				"y": -.225,
				"w": 2,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "MP",
				"x": 6.3,
				"y": -.225,
				"w": 2,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			}
		],
		"body": {
			"w": 13.2,
			"h": 5.25,
			"z": 2,
			"kind": "box",
			"color": 15261896
		},
		"courtyard": {
			"w": 15.6,
			"h": 6.6,
			"cy": .175
		},
		"edge": "bottom",
		"bridgedPins": ["MP"]
	},
	{
		"id": "FPC_1.0mm_10P",
		"description": "FPC/FFC ZIF connector, 1.0mm pitch, 10 contacts (Molex 200528-0100). Pins 1..10; MP = mounting tabs (connect to GND). [from KiCad Molex_200528-0100_1x10-1MP_P1.00mm_Horizontal]",
		"mount": "smd",
		"pads": [
			{
				"pin": "1",
				"x": -4.5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "2",
				"x": -3.5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "3",
				"x": -2.5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "4",
				"x": -1.5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "5",
				"x": -.5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "6",
				"x": .5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "7",
				"x": 1.5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "8",
				"x": 2.5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "9",
				"x": 3.5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "10",
				"x": 4.5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "MP",
				"x": -7.3,
				"y": -.225,
				"w": 2,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "MP",
				"x": 7.3,
				"y": -.225,
				"w": 2,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			}
		],
		"body": {
			"w": 15.2,
			"h": 5.25,
			"z": 2,
			"kind": "box",
			"color": 15261896
		},
		"courtyard": {
			"w": 17.6,
			"h": 6.6,
			"cy": .175
		},
		"edge": "bottom",
		"bridgedPins": ["MP"]
	},
	{
		"id": "FPC_1.0mm_12P",
		"description": "FPC/FFC ZIF connector, 1.0mm pitch, 12 contacts (Molex 200528-0120). Pins 1..12; MP = mounting tabs (connect to GND). [from KiCad Molex_200528-0120_1x12-1MP_P1.00mm_Horizontal]",
		"mount": "smd",
		"pads": [
			{
				"pin": "1",
				"x": -5.5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "2",
				"x": -4.5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "3",
				"x": -3.5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "4",
				"x": -2.5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "5",
				"x": -1.5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "6",
				"x": -.5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "7",
				"x": .5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "8",
				"x": 1.5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "9",
				"x": 2.5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "10",
				"x": 3.5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "11",
				"x": 4.5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "12",
				"x": 5.5,
				"y": 2.475,
				"w": .4,
				"h": 1,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "MP",
				"x": -8.3,
				"y": -.225,
				"w": 2,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "MP",
				"x": 8.3,
				"y": -.225,
				"w": 2,
				"h": 1.3,
				"shape": "rect",
				"type": "smd"
			}
		],
		"body": {
			"w": 17.2,
			"h": 5.25,
			"z": 2,
			"kind": "box",
			"color": 15261896
		},
		"courtyard": {
			"w": 19.6,
			"h": 6.6,
			"cy": .175
		},
		"edge": "bottom",
		"bridgedPins": ["MP"]
	},
	{
		"id": "Relay_SPDT_Omron_G5LE",
		"description": "SPDT power relay Omron G5LE-1 (10 A). Pads 1,2 = coil; pads 3,4,5 = the three contacts (COM/NO/NC - confirm which is which in the datasheet before routing the load). Drive the coil from a transistor/MOSFET with a flyback diode across it. [from KiCad Relay_SPDT_Omron-G5LE-1]",
		"mount": "tht",
		"pads": [
			{
				"pin": "1",
				"x": 0,
				"y": 8.7,
				"w": 2.5,
				"h": 2.5,
				"shape": "rect",
				"type": "tht",
				"drill": 1.3
			},
			{
				"pin": "2",
				"x": -6,
				"y": 6.7,
				"w": 2.5,
				"h": 2.5,
				"shape": "oval",
				"type": "tht",
				"drill": 1.3
			},
			{
				"pin": "3",
				"x": -6,
				"y": -5.5,
				"w": 2.5,
				"h": 2.5,
				"shape": "oval",
				"type": "tht",
				"drill": 1.3
			},
			{
				"pin": "4",
				"x": 6,
				"y": -5.5,
				"w": 2.5,
				"h": 2.5,
				"shape": "oval",
				"type": "tht",
				"drill": 1.3
			},
			{
				"pin": "5",
				"x": 6,
				"y": 6.7,
				"w": 2.5,
				"h": 2.5,
				"shape": "oval",
				"type": "tht",
				"drill": 1.3
			}
		],
		"body": {
			"w": 16.5,
			"h": 22.5,
			"z": 15.7,
			"kind": "box",
			"color": 2777784
		},
		"courtyard": {
			"w": 17,
			"h": 23
		},
		"aliases": {
			"COIL1": "1",
			"COIL2": "2"
		}
	},
	{
		"id": "Relay_SPDT_Hongfa_JQC-3FF",
		"description": "SPDT power relay Hongfa JQC-3FF (10 A). Pads: A1, A2 = coil; 11 = COM, 12 = NC, 14 = NO. Drive the coil from a transistor/MOSFET with a flyback diode across it. [from KiCad Relay_SPDT_Hongfa_JQC-3FF_0XX-1Z]",
		"mount": "tht",
		"pads": [
			{
				"pin": "11",
				"x": -8.1,
				"y": -0,
				"w": 2.5,
				"h": 2.5,
				"shape": "circle",
				"type": "tht",
				"drill": 1.3
			},
			{
				"pin": "12",
				"x": 6.1,
				"y": 6,
				"w": 2.5,
				"h": 2.5,
				"shape": "circle",
				"type": "tht",
				"drill": 1.3
			},
			{
				"pin": "14",
				"x": 6.1,
				"y": -6,
				"w": 2.5,
				"h": 2.5,
				"shape": "circle",
				"type": "tht",
				"drill": 1.3
			},
			{
				"pin": "A1",
				"x": -6.1,
				"y": 6,
				"w": 2.5,
				"h": 2.5,
				"shape": "rect",
				"type": "tht",
				"drill": 1.3
			},
			{
				"pin": "A2",
				"x": -6.1,
				"y": -6,
				"w": 2.5,
				"h": 2.5,
				"shape": "circle",
				"type": "tht",
				"drill": 1.3
			}
		],
		"body": {
			"w": 19,
			"h": 15.4,
			"z": 15.5,
			"kind": "box",
			"color": 2777784
		},
		"courtyard": {
			"w": 19.8,
			"h": 16.2
		},
		"aliases": {
			"COIL1": "A1",
			"COIL2": "A2",
			"COM": "11",
			"NC": "12",
			"NO": "14"
		}
	},
	{
		"id": "Relay_DPDT_Omron_G5V-2",
		"description": "DPDT signal relay Omron G5V-2 (1 A). Pads 1 and 16 = coil; pads 4,6,8 and 9,11,13 = the two changeover contact sets (confirm COM/NC/NO per the datasheet). Flyback diode across the coil. [from KiCad Relay_DPDT_Omron_G5V-2]",
		"mount": "tht",
		"pads": [
			{
				"pin": "1",
				"x": -3.81,
				"y": 8.89,
				"w": 1.4,
				"h": 1.4,
				"shape": "rect",
				"type": "tht",
				"drill": .7
			},
			{
				"pin": "4",
				"x": -3.81,
				"y": 1.27,
				"w": 1.4,
				"h": 1.4,
				"shape": "circle",
				"type": "tht",
				"drill": .7
			},
			{
				"pin": "6",
				"x": -3.81,
				"y": -3.81,
				"w": 1.4,
				"h": 1.4,
				"shape": "circle",
				"type": "tht",
				"drill": .7
			},
			{
				"pin": "8",
				"x": -3.81,
				"y": -8.89,
				"w": 1.4,
				"h": 1.4,
				"shape": "circle",
				"type": "tht",
				"drill": .7
			},
			{
				"pin": "9",
				"x": 3.81,
				"y": -8.89,
				"w": 1.4,
				"h": 1.4,
				"shape": "circle",
				"type": "tht",
				"drill": .7
			},
			{
				"pin": "11",
				"x": 3.81,
				"y": -3.81,
				"w": 1.4,
				"h": 1.4,
				"shape": "circle",
				"type": "tht",
				"drill": .7
			},
			{
				"pin": "13",
				"x": 3.81,
				"y": 1.27,
				"w": 1.4,
				"h": 1.4,
				"shape": "circle",
				"type": "tht",
				"drill": .7
			},
			{
				"pin": "16",
				"x": 3.81,
				"y": 8.89,
				"w": 1.4,
				"h": 1.4,
				"shape": "circle",
				"type": "tht",
				"drill": .7
			}
		],
		"body": {
			"w": 10.1,
			"h": 20.3,
			"z": 10,
			"kind": "box",
			"color": 2763310
		},
		"courtyard": {
			"w": 10.58,
			"h": 20.8,
			"cy": -.01
		},
		"aliases": {
			"COIL1": "1",
			"COIL2": "16"
		}
	},
	{
		"id": "Relay_DPDT_Omron_G6K-2F",
		"description": "DPDT SMD signal relay Omron G6K-2F (1 A). Pads A1, A2 = coil; first contact set 11 = COM, 12 = NC, 14 = NO; second set 21 = COM, 22 = NC, 24 = NO. Flyback diode across the coil. [from KiCad Relay_DPDT_Omron_G6K-2F]",
		"mount": "smd",
		"pads": [
			{
				"pin": "11",
				"x": -3.5,
				"y": -1.27,
				"w": 1.8,
				"h": .8,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "12",
				"x": -3.5,
				"y": 1.27,
				"w": 1.8,
				"h": .8,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "14",
				"x": -3.5,
				"y": -3.81,
				"w": 1.8,
				"h": .8,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "21",
				"x": 3.5,
				"y": -1.27,
				"w": 1.8,
				"h": .8,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "22",
				"x": 3.5,
				"y": 1.27,
				"w": 1.8,
				"h": .8,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "24",
				"x": 3.5,
				"y": -3.81,
				"w": 1.8,
				"h": .8,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "A1",
				"x": -3.5,
				"y": 3.81,
				"w": 1.8,
				"h": .8,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "A2",
				"x": 3.5,
				"y": 3.81,
				"w": 1.8,
				"h": .8,
				"shape": "rect",
				"type": "smd"
			}
		],
		"body": {
			"w": 6.5,
			"h": 10,
			"z": 5.4,
			"kind": "box",
			"color": 2763310
		},
		"courtyard": {
			"w": 9.3,
			"h": 10.5
		},
		"aliases": {
			"COIL1": "A1",
			"COIL2": "A2",
			"COM1": "11",
			"NC1": "12",
			"NO1": "14",
			"COM2": "21",
			"NC2": "22",
			"NO2": "24"
		}
	},
	{
		"id": "BatteryHolder_CR2032_Keystone_3034",
		"description": "SMD coin-cell holder for CR2032 (Keystone 3034). Pins: 1 = +, 2 = -. [from KiCad BatteryHolder_Keystone_3034_1x20mm]",
		"mount": "smd",
		"pads": [
			{
				"pin": "1",
				"x": -10.985,
				"y": .689,
				"w": 1.27,
				"h": 5.08,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "1",
				"x": 10.985,
				"y": .689,
				"w": 1.27,
				"h": 5.08,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "2",
				"x": 0,
				"y": .689,
				"w": 17.8,
				"h": 17.8,
				"shape": "circle",
				"type": "smd"
			}
		],
		"body": {
			"w": 21.26,
			"h": 16.158,
			"z": 4,
			"kind": "box",
			"color": 12105916
		},
		"courtyard": {
			"w": 23.74,
			"h": 20.994,
			"cy": .69
		},
		"bridgedPins": ["1"],
		"aliases": {
			"+": "1",
			"-": "2"
		}
	},
	{
		"id": "BatteryHolder_CR2032_Keystone_1058",
		"description": "Through-hole coin-cell holder for CR2032 (Keystone 1058). Pins: 1 = +, 2 = -. [from KiCad BatteryHolder_Keystone_1058_1x2032]",
		"mount": "smd",
		"pads": [{
			"pin": "1",
			"x": -14.68,
			"y": -0,
			"w": 2.54,
			"h": 3.51,
			"shape": "rect",
			"type": "smd"
		}, {
			"pin": "2",
			"x": 14.68,
			"y": -0,
			"w": 2.54,
			"h": 3.51,
			"shape": "rect",
			"type": "smd"
		}],
		"body": {
			"w": 28.4,
			"h": 16,
			"z": 4,
			"kind": "box",
			"color": 12105916
		},
		"courtyard": {
			"w": 32.9,
			"h": 23.598
		},
		"aliases": {
			"+": "1",
			"-": "2"
		}
	},
	{
		"id": "BatteryHolder_CR2032_BS-07",
		"description": "Through-hole CR2032 holder (Myoung BS-07-A1BJ001). Pins: 1 = +, 2 = -. [from KiCad BatteryHolder_MYOUNG_BS-07-A1BJ001_CR2032]",
		"mount": "tht",
		"pads": [{
			"pin": "1",
			"x": -10.7,
			"y": -0,
			"w": 2,
			"h": 2,
			"shape": "rect",
			"type": "tht",
			"drill": 1.5
		}, {
			"pin": "2",
			"x": 10.1,
			"y": -0,
			"w": 2,
			"h": 2,
			"shape": "circle",
			"type": "tht",
			"drill": 1.5
		}],
		"body": {
			"w": 26.6,
			"h": 23.2,
			"z": 4,
			"kind": "box",
			"color": 12105916
		},
		"courtyard": {
			"w": 27.415,
			"h": 6.3,
			"cx": .157
		},
		"aliases": {
			"+": "1",
			"-": "2"
		}
	},
	{
		"id": "BatteryHolder_18650_Keystone_1042",
		"description": "Through-hole 18650 Li-ion cell holder (Keystone 1042). Pins: 1 = +, 2 = -. Add reverse-polarity and under-voltage protection. [from KiCad BatteryHolder_Keystone_1042_1x18650]",
		"mount": "smd",
		"pads": [
			{
				"pin": "MP",
				"x": -36.13,
				"y": 8,
				"w": 2.39,
				"h": 2.39,
				"shape": "circle",
				"type": "npth",
				"drill": 2.39
			},
			{
				"pin": "MP",
				"x": -27.62,
				"y": -8,
				"w": 3.45,
				"h": 3.45,
				"shape": "circle",
				"type": "npth",
				"drill": 3.45
			},
			{
				"pin": "MP",
				"x": 27.62,
				"y": 8,
				"w": 3.45,
				"h": 3.45,
				"shape": "circle",
				"type": "npth",
				"drill": 3.45
			},
			{
				"pin": "1",
				"x": -39.69,
				"y": -0,
				"w": 7.5,
				"h": 6.5,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "2",
				"x": 39.69,
				"y": -0,
				"w": 7.5,
				"h": 6.5,
				"shape": "rect",
				"type": "smd"
			}
		],
		"body": {
			"w": 77.06,
			"h": 20.65,
			"z": 20,
			"kind": "box",
			"color": 2763310
		},
		"courtyard": {
			"w": 87.88,
			"h": 21.66
		},
		"aliases": {
			"+": "1",
			"-": "2"
		}
	},
	{
		"id": "BatteryHolder_AA_Keystone_2460",
		"description": "Through-hole AA cell holder (Keystone 2460). Pins: 1 = +, 2 = -. [from KiCad BatteryHolder_Keystone_2460_1xAA]",
		"mount": "tht",
		"pads": [
			{
				"pin": "MP",
				"x": -23.25,
				"y": 5.995,
				"w": 2.64,
				"h": 2.64,
				"shape": "circle",
				"type": "npth",
				"drill": 2.64
			},
			{
				"pin": "MP",
				"x": 23.23,
				"y": -5.995,
				"w": 2.64,
				"h": 2.64,
				"shape": "circle",
				"type": "npth",
				"drill": 2.64
			},
			{
				"pin": "1",
				"x": -26,
				"y": -0,
				"w": 2,
				"h": 2,
				"shape": "rect",
				"type": "tht",
				"drill": 1.02
			},
			{
				"pin": "2",
				"x": 25.99,
				"y": -0,
				"w": 2,
				"h": 2,
				"shape": "circle",
				"type": "tht",
				"drill": 1.02
			}
		],
		"body": {
			"w": 57,
			"h": 16.89,
			"z": 16,
			"kind": "box",
			"color": 2763310
		},
		"courtyard": {
			"w": 57.5,
			"h": 17.4
		},
		"aliases": {
			"+": "1",
			"-": "2"
		}
	},
	{
		"id": "BatteryHolder_2xAA_Keystone_2462",
		"description": "Through-hole 2xAA cell holder (Keystone 2462). Pins: 1 = +, 2 = -. [from KiCad BatteryHolder_Keystone_2462_2xAA]",
		"mount": "tht",
		"pads": [
			{
				"pin": "MP",
				"x": 0,
				"y": 7.495,
				"w": 3.3,
				"h": 3.3,
				"shape": "circle",
				"type": "npth",
				"drill": 3.3
			},
			{
				"pin": "MP",
				"x": 0,
				"y": -7.495,
				"w": 3.3,
				"h": 3.3,
				"shape": "circle",
				"type": "npth",
				"drill": 3.3
			},
			{
				"pin": "1",
				"x": -27.165,
				"y": 7.495,
				"w": 2,
				"h": 2,
				"shape": "rect",
				"type": "tht",
				"drill": 1.02
			},
			{
				"pin": "2",
				"x": -27.165,
				"y": -7.495,
				"w": 2,
				"h": 2,
				"shape": "circle",
				"type": "tht",
				"drill": 1.02
			}
		],
		"body": {
			"w": 59.51,
			"h": 32.92,
			"z": 16,
			"kind": "box",
			"color": 2763310
		},
		"courtyard": {
			"w": 60.01,
			"h": 33.43
		},
		"aliases": {
			"+": "1",
			"-": "2"
		}
	},
	{
		"id": "SMA_Vertical_Amphenol_132134",
		"description": "SMA RF jack, vertical through-hole (Amphenol 132134). Pin 1 = centre/signal, pin 2 = ground (4 legs). 50-ohm RF trace to pin 1. [from KiCad SMA_Amphenol_132134_Vertical]",
		"mount": "tht",
		"pads": [
			{
				"pin": "1",
				"x": 0,
				"y": -0,
				"w": 2.05,
				"h": 2.05,
				"shape": "circle",
				"type": "tht",
				"drill": 1.5
			},
			{
				"pin": "2",
				"x": -2.54,
				"y": 2.54,
				"w": 2.25,
				"h": 2.25,
				"shape": "circle",
				"type": "tht",
				"drill": 1.7
			},
			{
				"pin": "2",
				"x": -2.54,
				"y": -2.54,
				"w": 2.25,
				"h": 2.25,
				"shape": "circle",
				"type": "tht",
				"drill": 1.7
			},
			{
				"pin": "2",
				"x": 2.54,
				"y": 2.54,
				"w": 2.25,
				"h": 2.25,
				"shape": "circle",
				"type": "tht",
				"drill": 1.7
			},
			{
				"pin": "2",
				"x": 2.54,
				"y": -2.54,
				"w": 2.25,
				"h": 2.25,
				"shape": "circle",
				"type": "tht",
				"drill": 1.7
			}
		],
		"body": {
			"w": 7,
			"h": 7,
			"z": 9,
			"kind": "cylinder",
			"color": 13676640
		},
		"courtyard": {
			"w": 8.34,
			"h": 8.34
		},
		"bridgedPins": ["2"],
		"aliases": {
			"SIG": "1",
			"GND": "2"
		}
	},
	{
		"id": "SMA_Vertical_Amphenol_901-144",
		"description": "SMA RF jack, vertical through-hole (Amphenol 901-144). Pin 1 = centre/signal, pin 2 = ground. 50-ohm RF trace to pin 1. [from KiCad SMA_Amphenol_901-144_Vertical]",
		"mount": "tht",
		"pads": [
			{
				"pin": "1",
				"x": 0,
				"y": -0,
				"w": 2.05,
				"h": 2.05,
				"shape": "circle",
				"type": "tht",
				"drill": 1.5
			},
			{
				"pin": "2",
				"x": -2.54,
				"y": 2.54,
				"w": 2.25,
				"h": 2.25,
				"shape": "circle",
				"type": "tht",
				"drill": 1.7
			},
			{
				"pin": "2",
				"x": -2.54,
				"y": -2.54,
				"w": 2.25,
				"h": 2.25,
				"shape": "circle",
				"type": "tht",
				"drill": 1.7
			},
			{
				"pin": "2",
				"x": 2.54,
				"y": 2.54,
				"w": 2.25,
				"h": 2.25,
				"shape": "circle",
				"type": "tht",
				"drill": 1.7
			},
			{
				"pin": "2",
				"x": 2.54,
				"y": -2.54,
				"w": 2.25,
				"h": 2.25,
				"shape": "circle",
				"type": "tht",
				"drill": 1.7
			}
		],
		"body": {
			"w": 6.35,
			"h": 6.35,
			"z": 9,
			"kind": "cylinder",
			"color": 13676640
		},
		"courtyard": {
			"w": 8.34,
			"h": 8.34
		},
		"bridgedPins": ["2"],
		"aliases": {
			"SIG": "1",
			"GND": "2"
		}
	},
	{
		"id": "SMA_Horizontal_Molex_73251",
		"description": "SMA RF jack, right-angle through-hole (Molex 73251-2200). Pin 1 = centre/signal, pin 2 = ground. 50-ohm RF trace to pin 1. [from KiCad SMA_Molex_73251-2200_Horizontal]",
		"mount": "tht",
		"pads": [
			{
				"pin": "1",
				"x": 0,
				"y": -6.725,
				"w": 2.25,
				"h": 2.25,
				"shape": "circle",
				"type": "tht",
				"drill": 1.5
			},
			{
				"pin": "2",
				"x": -2.54,
				"y": -4.185,
				"w": 2.25,
				"h": 2.25,
				"shape": "circle",
				"type": "tht",
				"drill": 1.5
			},
			{
				"pin": "2",
				"x": -2.54,
				"y": -9.265,
				"w": 2.25,
				"h": 2.25,
				"shape": "circle",
				"type": "tht",
				"drill": 1.5
			},
			{
				"pin": "2",
				"x": 2.54,
				"y": -4.185,
				"w": 2.25,
				"h": 2.25,
				"shape": "circle",
				"type": "tht",
				"drill": 1.5
			},
			{
				"pin": "2",
				"x": 2.54,
				"y": -9.265,
				"w": 2.25,
				"h": 2.25,
				"shape": "circle",
				"type": "tht",
				"drill": 1.5
			}
		],
		"body": {
			"w": 7.8,
			"h": 19.55,
			"z": 8,
			"kind": "box",
			"color": 13676640
		},
		"courtyard": {
			"w": 8.8,
			"h": 21.16,
			"cy": -.305
		},
		"edge": "bottom",
		"bridgedPins": ["2"],
		"aliases": {
			"SIG": "1",
			"GND": "2"
		}
	},
	{
		"id": "SMA_EdgeLaunch_Samtec",
		"description": "SMA edge-launch jack (Samtec SMA-J-P-H-ST-EM1). Pin 1 = centre/signal, pin 2 = ground. Only the top-side pads are modelled; add the bottom-side ground pads manually or via copper pour. [from KiCad SMA_Samtec_SMA-J-P-H-ST-EM1_EdgeMount] (2 back-side/edge pads not modelled)",
		"mount": "smd",
		"pads": [
			{
				"pin": "1",
				"x": -4.955,
				"y": -0,
				"w": 3.2,
				"h": 1.27,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "2",
				"x": -5.205,
				"y": 2.825,
				"w": 3.7,
				"h": 1.35,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "2",
				"x": -5.205,
				"y": -2.825,
				"w": 3.7,
				"h": 1.35,
				"shape": "rect",
				"type": "smd"
			}
		],
		"body": {
			"w": 13.33,
			"h": 6.35,
			"z": 8,
			"kind": "box",
			"color": 13676640
		},
		"courtyard": {
			"w": 14.72,
			"h": 8,
			"cx": -.195
		},
		"edge": "bottom",
		"bridgedPins": ["2"],
		"aliases": {
			"SIG": "1",
			"GND": "2"
		},
		"approx": true
	},
	{
		"id": "BGA-49_7x7_P0.8",
		"description": "BGA-49 7x7 balls, 0.8mm pitch. Balls named by row letter + column number (A1 top-left). Needs 4+ layers; 0.5mm pitch parts need via-in-pad/HDI that most budget fabs do not offer. [from KiCad Analog_BGA-49_6.25x6.25mm_Layout7x7_P0.8mm]",
		"mount": "smd",
		"pads": [
			{
				"pin": "A1",
				"x": -2.4,
				"y": 2.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A2",
				"x": -1.6,
				"y": 2.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A3",
				"x": -.8,
				"y": 2.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A4",
				"x": 0,
				"y": 2.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A5",
				"x": .8,
				"y": 2.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A6",
				"x": 1.6,
				"y": 2.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A7",
				"x": 2.4,
				"y": 2.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B1",
				"x": -2.4,
				"y": 1.6,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B2",
				"x": -1.6,
				"y": 1.6,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B3",
				"x": -.8,
				"y": 1.6,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B4",
				"x": 0,
				"y": 1.6,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B5",
				"x": .8,
				"y": 1.6,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B6",
				"x": 1.6,
				"y": 1.6,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B7",
				"x": 2.4,
				"y": 1.6,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C1",
				"x": -2.4,
				"y": .8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C2",
				"x": -1.6,
				"y": .8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C3",
				"x": -.8,
				"y": .8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C4",
				"x": 0,
				"y": .8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C5",
				"x": .8,
				"y": .8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C6",
				"x": 1.6,
				"y": .8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C7",
				"x": 2.4,
				"y": .8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D1",
				"x": -2.4,
				"y": -0,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D2",
				"x": -1.6,
				"y": -0,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D3",
				"x": -.8,
				"y": -0,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D4",
				"x": 0,
				"y": -0,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D5",
				"x": .8,
				"y": -0,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D6",
				"x": 1.6,
				"y": -0,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D7",
				"x": 2.4,
				"y": -0,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E1",
				"x": -2.4,
				"y": -.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E2",
				"x": -1.6,
				"y": -.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E3",
				"x": -.8,
				"y": -.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E4",
				"x": 0,
				"y": -.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E5",
				"x": .8,
				"y": -.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E6",
				"x": 1.6,
				"y": -.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E7",
				"x": 2.4,
				"y": -.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F1",
				"x": -2.4,
				"y": -1.6,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F2",
				"x": -1.6,
				"y": -1.6,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F3",
				"x": -.8,
				"y": -1.6,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F4",
				"x": 0,
				"y": -1.6,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F5",
				"x": .8,
				"y": -1.6,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F6",
				"x": 1.6,
				"y": -1.6,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F7",
				"x": 2.4,
				"y": -1.6,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G1",
				"x": -2.4,
				"y": -2.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G2",
				"x": -1.6,
				"y": -2.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G3",
				"x": -.8,
				"y": -2.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G4",
				"x": 0,
				"y": -2.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G5",
				"x": .8,
				"y": -2.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G6",
				"x": 1.6,
				"y": -2.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G7",
				"x": 2.4,
				"y": -2.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			}
		],
		"body": {
			"w": 6.25,
			"h": 6.25,
			"z": 1.2,
			"kind": "qfn"
		},
		"courtyard": {
			"w": 8.26,
			"h": 8.26
		}
	},
	{
		"id": "BGA-64_10x10_P0.8",
		"description": "BGA-64 (10x10 grid), 0.8mm pitch. Balls named by row letter + column number (A1 top-left). Needs 4+ layers; 0.5mm pitch parts need via-in-pad/HDI that most budget fabs do not offer. [from KiCad BGA-64_9.0x9.0mm_Layout10x10_P0.8mm]",
		"mount": "smd",
		"pads": [
			{
				"pin": "A1",
				"x": -3.6,
				"y": 3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A2",
				"x": -2.8,
				"y": 3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A3",
				"x": -2,
				"y": 3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A4",
				"x": -1.2,
				"y": 3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A5",
				"x": -.4,
				"y": 3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A6",
				"x": .4,
				"y": 3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A7",
				"x": 1.2,
				"y": 3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A8",
				"x": 2,
				"y": 3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A9",
				"x": 2.8,
				"y": 3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A10",
				"x": 3.6,
				"y": 3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B1",
				"x": -3.6,
				"y": 2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B2",
				"x": -2.8,
				"y": 2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B3",
				"x": -2,
				"y": 2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B4",
				"x": -1.2,
				"y": 2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B5",
				"x": -.4,
				"y": 2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B6",
				"x": .4,
				"y": 2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B7",
				"x": 1.2,
				"y": 2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B8",
				"x": 2,
				"y": 2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B9",
				"x": 2.8,
				"y": 2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B10",
				"x": 3.6,
				"y": 2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C1",
				"x": -3.6,
				"y": 2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C2",
				"x": -2.8,
				"y": 2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C9",
				"x": 2.8,
				"y": 2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C10",
				"x": 3.6,
				"y": 2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D1",
				"x": -3.6,
				"y": 1.2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D2",
				"x": -2.8,
				"y": 1.2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D9",
				"x": 2.8,
				"y": 1.2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D10",
				"x": 3.6,
				"y": 1.2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E1",
				"x": -3.6,
				"y": .4,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E2",
				"x": -2.8,
				"y": .4,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E9",
				"x": 2.8,
				"y": .4,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E10",
				"x": 3.6,
				"y": .4,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F1",
				"x": -3.6,
				"y": -.4,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F2",
				"x": -2.8,
				"y": -.4,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F9",
				"x": 2.8,
				"y": -.4,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F10",
				"x": 3.6,
				"y": -.4,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G1",
				"x": -3.6,
				"y": -1.2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G2",
				"x": -2.8,
				"y": -1.2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G9",
				"x": 2.8,
				"y": -1.2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G10",
				"x": 3.6,
				"y": -1.2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H1",
				"x": -3.6,
				"y": -2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H2",
				"x": -2.8,
				"y": -2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H9",
				"x": 2.8,
				"y": -2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H10",
				"x": 3.6,
				"y": -2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J1",
				"x": -3.6,
				"y": -2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J2",
				"x": -2.8,
				"y": -2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J3",
				"x": -2,
				"y": -2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J4",
				"x": -1.2,
				"y": -2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J5",
				"x": -.38,
				"y": -2.79,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J6",
				"x": .4,
				"y": -2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J7",
				"x": 1.2,
				"y": -2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J8",
				"x": 2,
				"y": -2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J9",
				"x": 2.8,
				"y": -2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J10",
				"x": 3.6,
				"y": -2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K1",
				"x": -3.6,
				"y": -3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K2",
				"x": -2.8,
				"y": -3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K3",
				"x": -2,
				"y": -3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K4",
				"x": -1.2,
				"y": -3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K5",
				"x": -.4,
				"y": -3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K6",
				"x": .4,
				"y": -3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K7",
				"x": 1.2,
				"y": -3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K8",
				"x": 2,
				"y": -3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K9",
				"x": 2.8,
				"y": -3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K10",
				"x": 3.6,
				"y": -3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			}
		],
		"body": {
			"w": 9,
			"h": 9,
			"z": 1.2,
			"kind": "qfn"
		},
		"courtyard": {
			"w": 11,
			"h": 11
		}
	},
	{
		"id": "BGA-48_6x8_P0.8",
		"description": "BGA-48 6x8 balls, 0.8mm pitch (SPI/NOR flash, small NAND). Balls named by row letter + column number (A1 top-left). Needs 4+ layers; 0.5mm pitch parts need via-in-pad/HDI that most budget fabs do not offer. [from KiCad BGA-48_8.0x9.0mm_Layout6x8_P0.8mm]",
		"mount": "smd",
		"pads": [
			{
				"pin": "A1",
				"x": -2,
				"y": 2.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A2",
				"x": -1.2,
				"y": 2.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A3",
				"x": -.4,
				"y": 2.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A4",
				"x": .4,
				"y": 2.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A5",
				"x": 1.2,
				"y": 2.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A6",
				"x": 2,
				"y": 2.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B1",
				"x": -2,
				"y": 2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B2",
				"x": -1.2,
				"y": 2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B3",
				"x": -.4,
				"y": 2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B4",
				"x": .4,
				"y": 2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B5",
				"x": 1.2,
				"y": 2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B6",
				"x": 2,
				"y": 2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C1",
				"x": -2,
				"y": 1.2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C2",
				"x": -1.2,
				"y": 1.2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C3",
				"x": -.4,
				"y": 1.2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C4",
				"x": .4,
				"y": 1.2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C5",
				"x": 1.2,
				"y": 1.2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C6",
				"x": 2,
				"y": 1.2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D1",
				"x": -2,
				"y": .4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D2",
				"x": -1.2,
				"y": .4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D3",
				"x": -.4,
				"y": .4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D4",
				"x": .4,
				"y": .4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D5",
				"x": 1.2,
				"y": .4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D6",
				"x": 2,
				"y": .4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E1",
				"x": -2,
				"y": -.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E2",
				"x": -1.2,
				"y": -.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E3",
				"x": -.4,
				"y": -.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E4",
				"x": .4,
				"y": -.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E5",
				"x": 1.2,
				"y": -.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E6",
				"x": 2,
				"y": -.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F1",
				"x": -2,
				"y": -1.2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F2",
				"x": -1.2,
				"y": -1.2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F3",
				"x": -.4,
				"y": -1.2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F4",
				"x": .4,
				"y": -1.2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F5",
				"x": 1.2,
				"y": -1.2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F6",
				"x": 2,
				"y": -1.2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G1",
				"x": -2,
				"y": -2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G2",
				"x": -1.2,
				"y": -2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G3",
				"x": -.4,
				"y": -2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G4",
				"x": .4,
				"y": -2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G5",
				"x": 1.2,
				"y": -2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G6",
				"x": 2,
				"y": -2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H1",
				"x": -2,
				"y": -2.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H2",
				"x": -1.2,
				"y": -2.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H3",
				"x": -.4,
				"y": -2.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H4",
				"x": .4,
				"y": -2.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H5",
				"x": 1.2,
				"y": -2.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H6",
				"x": 2,
				"y": -2.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			}
		],
		"body": {
			"w": 8,
			"h": 9,
			"z": 1.2,
			"kind": "qfn"
		},
		"courtyard": {
			"w": 10,
			"h": 11
		}
	},
	{
		"id": "LFBGA-100_10x10_P0.8",
		"description": "LFBGA-100 10x10mm, 0.8mm pitch (STM32). Balls named by row letter + column number (A1 top-left). Needs 4+ layers; 0.5mm pitch parts need via-in-pad/HDI that most budget fabs do not offer. [from KiCad LFBGA-100_10x10mm_Layout10x10_P0.8mm]",
		"mount": "smd",
		"pads": [
			{
				"pin": "A1",
				"x": -3.6,
				"y": 3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A2",
				"x": -2.8,
				"y": 3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A3",
				"x": -2,
				"y": 3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A4",
				"x": -1.2,
				"y": 3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A5",
				"x": -.4,
				"y": 3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A6",
				"x": .4,
				"y": 3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A7",
				"x": 1.2,
				"y": 3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A8",
				"x": 2,
				"y": 3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A9",
				"x": 2.8,
				"y": 3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A10",
				"x": 3.6,
				"y": 3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B1",
				"x": -3.6,
				"y": 2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B2",
				"x": -2.8,
				"y": 2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B3",
				"x": -2,
				"y": 2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B4",
				"x": -1.2,
				"y": 2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B5",
				"x": -.4,
				"y": 2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B6",
				"x": .4,
				"y": 2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B7",
				"x": 1.2,
				"y": 2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B8",
				"x": 2,
				"y": 2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B9",
				"x": 2.8,
				"y": 2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B10",
				"x": 3.6,
				"y": 2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C1",
				"x": -3.6,
				"y": 2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C2",
				"x": -2.8,
				"y": 2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C3",
				"x": -2,
				"y": 2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C4",
				"x": -1.2,
				"y": 2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C5",
				"x": -.4,
				"y": 2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C6",
				"x": .4,
				"y": 2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C7",
				"x": 1.2,
				"y": 2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C8",
				"x": 2,
				"y": 2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C9",
				"x": 2.8,
				"y": 2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C10",
				"x": 3.6,
				"y": 2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D1",
				"x": -3.6,
				"y": 1.2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D2",
				"x": -2.8,
				"y": 1.2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D3",
				"x": -2,
				"y": 1.2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D4",
				"x": -1.2,
				"y": 1.2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D5",
				"x": -.4,
				"y": 1.2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D6",
				"x": .4,
				"y": 1.2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D7",
				"x": 1.2,
				"y": 1.2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D8",
				"x": 2,
				"y": 1.2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D9",
				"x": 2.8,
				"y": 1.2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D10",
				"x": 3.6,
				"y": 1.2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E1",
				"x": -3.6,
				"y": .4,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E2",
				"x": -2.8,
				"y": .4,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E3",
				"x": -2,
				"y": .4,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E4",
				"x": -1.2,
				"y": .4,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E5",
				"x": -.4,
				"y": .4,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E6",
				"x": .4,
				"y": .4,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E7",
				"x": 1.2,
				"y": .4,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E8",
				"x": 2,
				"y": .4,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E9",
				"x": 2.8,
				"y": .4,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E10",
				"x": 3.6,
				"y": .4,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F1",
				"x": -3.6,
				"y": -.4,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F2",
				"x": -2.8,
				"y": -.4,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F3",
				"x": -2,
				"y": -.4,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F4",
				"x": -1.2,
				"y": -.4,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F5",
				"x": -.4,
				"y": -.4,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F6",
				"x": .4,
				"y": -.4,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F7",
				"x": 1.2,
				"y": -.4,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F8",
				"x": 2,
				"y": -.4,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F9",
				"x": 2.8,
				"y": -.4,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F10",
				"x": 3.6,
				"y": -.4,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G1",
				"x": -3.6,
				"y": -1.2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G2",
				"x": -2.8,
				"y": -1.2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G3",
				"x": -2,
				"y": -1.2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G4",
				"x": -1.2,
				"y": -1.2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G5",
				"x": -.4,
				"y": -1.2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G6",
				"x": .4,
				"y": -1.2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G7",
				"x": 1.2,
				"y": -1.2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G8",
				"x": 2,
				"y": -1.2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G9",
				"x": 2.8,
				"y": -1.2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G10",
				"x": 3.6,
				"y": -1.2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H1",
				"x": -3.6,
				"y": -2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H2",
				"x": -2.8,
				"y": -2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H3",
				"x": -2,
				"y": -2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H4",
				"x": -1.2,
				"y": -2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H5",
				"x": -.4,
				"y": -2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H6",
				"x": .4,
				"y": -2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H7",
				"x": 1.2,
				"y": -2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H8",
				"x": 2,
				"y": -2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H9",
				"x": 2.8,
				"y": -2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H10",
				"x": 3.6,
				"y": -2,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J1",
				"x": -3.6,
				"y": -2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J2",
				"x": -2.8,
				"y": -2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J3",
				"x": -2,
				"y": -2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J4",
				"x": -1.2,
				"y": -2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J5",
				"x": -.4,
				"y": -2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J6",
				"x": .4,
				"y": -2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J7",
				"x": 1.2,
				"y": -2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J8",
				"x": 2,
				"y": -2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J9",
				"x": 2.8,
				"y": -2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J10",
				"x": 3.6,
				"y": -2.8,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K1",
				"x": -3.6,
				"y": -3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K2",
				"x": -2.8,
				"y": -3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K3",
				"x": -2,
				"y": -3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K4",
				"x": -1.2,
				"y": -3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K5",
				"x": -.4,
				"y": -3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K6",
				"x": .4,
				"y": -3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K7",
				"x": 1.2,
				"y": -3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K8",
				"x": 2,
				"y": -3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K9",
				"x": 2.8,
				"y": -3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K10",
				"x": 3.6,
				"y": -3.6,
				"w": .5,
				"h": .5,
				"shape": "circle",
				"type": "smd"
			}
		],
		"body": {
			"w": 10,
			"h": 10,
			"z": 1.2,
			"kind": "qfn"
		},
		"courtyard": {
			"w": 12,
			"h": 12
		}
	},
	{
		"id": "LFBGA-144_12x12_P0.8",
		"description": "LFBGA-144 10x10mm, 0.8mm pitch (STM32). Balls named by row letter + column number (A1 top-left). Needs 4+ layers; 0.5mm pitch parts need via-in-pad/HDI that most budget fabs do not offer. [from KiCad LFBGA-144_10x10mm_Layout12x12_P0.8mm]",
		"mount": "smd",
		"pads": [
			{
				"pin": "A1",
				"x": -4.4,
				"y": 4.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A2",
				"x": -3.6,
				"y": 4.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A3",
				"x": -2.8,
				"y": 4.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A4",
				"x": -2,
				"y": 4.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A5",
				"x": -1.2,
				"y": 4.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A6",
				"x": -.4,
				"y": 4.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A7",
				"x": .4,
				"y": 4.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A8",
				"x": 1.2,
				"y": 4.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A9",
				"x": 2,
				"y": 4.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A10",
				"x": 2.8,
				"y": 4.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A11",
				"x": 3.6,
				"y": 4.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A12",
				"x": 4.4,
				"y": 4.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B1",
				"x": -4.4,
				"y": 3.6,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B2",
				"x": -3.6,
				"y": 3.6,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B3",
				"x": -2.8,
				"y": 3.6,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B4",
				"x": -2,
				"y": 3.6,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B5",
				"x": -1.2,
				"y": 3.6,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B6",
				"x": -.4,
				"y": 3.6,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B7",
				"x": .4,
				"y": 3.6,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B8",
				"x": 1.2,
				"y": 3.6,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B9",
				"x": 2,
				"y": 3.6,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B10",
				"x": 2.8,
				"y": 3.6,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B11",
				"x": 3.6,
				"y": 3.6,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B12",
				"x": 4.4,
				"y": 3.6,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C1",
				"x": -4.4,
				"y": 2.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C2",
				"x": -3.6,
				"y": 2.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C3",
				"x": -2.8,
				"y": 2.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C4",
				"x": -2,
				"y": 2.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C5",
				"x": -1.2,
				"y": 2.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C6",
				"x": -.4,
				"y": 2.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C7",
				"x": .4,
				"y": 2.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C8",
				"x": 1.2,
				"y": 2.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C9",
				"x": 2,
				"y": 2.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C10",
				"x": 2.8,
				"y": 2.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C11",
				"x": 3.6,
				"y": 2.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C12",
				"x": 4.4,
				"y": 2.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D1",
				"x": -4.4,
				"y": 2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D2",
				"x": -3.6,
				"y": 2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D3",
				"x": -2.8,
				"y": 2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D4",
				"x": -2,
				"y": 2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D5",
				"x": -1.2,
				"y": 2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D6",
				"x": -.4,
				"y": 2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D7",
				"x": .4,
				"y": 2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D8",
				"x": 1.2,
				"y": 2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D9",
				"x": 2,
				"y": 2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D10",
				"x": 2.8,
				"y": 2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D11",
				"x": 3.6,
				"y": 2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D12",
				"x": 4.4,
				"y": 2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E1",
				"x": -4.4,
				"y": 1.2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E2",
				"x": -3.6,
				"y": 1.2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E3",
				"x": -2.8,
				"y": 1.2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E4",
				"x": -2,
				"y": 1.2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E5",
				"x": -1.2,
				"y": 1.2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E6",
				"x": -.4,
				"y": 1.2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E7",
				"x": .4,
				"y": 1.2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E8",
				"x": 1.2,
				"y": 1.2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E9",
				"x": 2,
				"y": 1.2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E10",
				"x": 2.8,
				"y": 1.2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E11",
				"x": 3.6,
				"y": 1.2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E12",
				"x": 4.4,
				"y": 1.2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F1",
				"x": -4.4,
				"y": .4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F2",
				"x": -3.6,
				"y": .4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F3",
				"x": -2.8,
				"y": .4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F4",
				"x": -2,
				"y": .4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F5",
				"x": -1.2,
				"y": .4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F6",
				"x": -.4,
				"y": .4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F7",
				"x": .4,
				"y": .4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F8",
				"x": 1.2,
				"y": .4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F9",
				"x": 2,
				"y": .4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F10",
				"x": 2.8,
				"y": .4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F11",
				"x": 3.6,
				"y": .4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F12",
				"x": 4.4,
				"y": .4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G1",
				"x": -4.4,
				"y": -.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G2",
				"x": -3.6,
				"y": -.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G3",
				"x": -2.8,
				"y": -.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G4",
				"x": -2,
				"y": -.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G5",
				"x": -1.2,
				"y": -.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G6",
				"x": -.4,
				"y": -.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G7",
				"x": .4,
				"y": -.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G8",
				"x": 1.2,
				"y": -.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G9",
				"x": 2,
				"y": -.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G10",
				"x": 2.8,
				"y": -.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G11",
				"x": 3.6,
				"y": -.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G12",
				"x": 4.4,
				"y": -.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H1",
				"x": -4.4,
				"y": -1.2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H2",
				"x": -3.6,
				"y": -1.2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H3",
				"x": -2.8,
				"y": -1.2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H4",
				"x": -2,
				"y": -1.2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H5",
				"x": -1.2,
				"y": -1.2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H6",
				"x": -.4,
				"y": -1.2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H7",
				"x": .4,
				"y": -1.2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H8",
				"x": 1.2,
				"y": -1.2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H9",
				"x": 2,
				"y": -1.2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H10",
				"x": 2.8,
				"y": -1.2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H11",
				"x": 3.6,
				"y": -1.2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H12",
				"x": 4.4,
				"y": -1.2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J1",
				"x": -4.4,
				"y": -2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J2",
				"x": -3.6,
				"y": -2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J3",
				"x": -2.8,
				"y": -2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J4",
				"x": -2,
				"y": -2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J5",
				"x": -1.2,
				"y": -2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J6",
				"x": -.4,
				"y": -2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J7",
				"x": .4,
				"y": -2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J8",
				"x": 1.2,
				"y": -2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J9",
				"x": 2,
				"y": -2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J10",
				"x": 2.8,
				"y": -2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J11",
				"x": 3.6,
				"y": -2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J12",
				"x": 4.4,
				"y": -2,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K1",
				"x": -4.4,
				"y": -2.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K2",
				"x": -3.6,
				"y": -2.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K3",
				"x": -2.8,
				"y": -2.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K4",
				"x": -2,
				"y": -2.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K5",
				"x": -1.2,
				"y": -2.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K6",
				"x": -.4,
				"y": -2.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K7",
				"x": .4,
				"y": -2.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K8",
				"x": 1.2,
				"y": -2.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K9",
				"x": 2,
				"y": -2.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K10",
				"x": 2.8,
				"y": -2.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K11",
				"x": 3.6,
				"y": -2.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K12",
				"x": 4.4,
				"y": -2.8,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L1",
				"x": -4.4,
				"y": -3.6,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L2",
				"x": -3.6,
				"y": -3.6,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L3",
				"x": -2.8,
				"y": -3.6,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L4",
				"x": -2,
				"y": -3.6,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L5",
				"x": -1.2,
				"y": -3.6,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L6",
				"x": -.4,
				"y": -3.6,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L7",
				"x": .4,
				"y": -3.6,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L8",
				"x": 1.2,
				"y": -3.6,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L9",
				"x": 2,
				"y": -3.6,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L10",
				"x": 2.8,
				"y": -3.6,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L11",
				"x": 3.6,
				"y": -3.6,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L12",
				"x": 4.4,
				"y": -3.6,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M1",
				"x": -4.4,
				"y": -4.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M2",
				"x": -3.6,
				"y": -4.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M3",
				"x": -2.8,
				"y": -4.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M4",
				"x": -2,
				"y": -4.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M5",
				"x": -1.2,
				"y": -4.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M6",
				"x": -.4,
				"y": -4.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M7",
				"x": .4,
				"y": -4.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M8",
				"x": 1.2,
				"y": -4.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M9",
				"x": 2,
				"y": -4.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M10",
				"x": 2.8,
				"y": -4.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M11",
				"x": 3.6,
				"y": -4.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M12",
				"x": 4.4,
				"y": -4.4,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			}
		],
		"body": {
			"w": 10,
			"h": 10,
			"z": 1.2,
			"kind": "qfn"
		},
		"courtyard": {
			"w": 12,
			"h": 12
		}
	},
	{
		"id": "BGA-144_13x13_P0.5",
		"description": "BGA-144 7x7mm, 0.5mm pitch (needs HDI/microvias to escape). Balls named by row letter + column number (A1 top-left). Needs 4+ layers; 0.5mm pitch parts need via-in-pad/HDI that most budget fabs do not offer. [from KiCad BGA-144_7.0x7.0mm_Layout13x13_P0.5mm_Ball0.3mm_Pad0.25mm_NSMD]",
		"mount": "smd",
		"pads": [
			{
				"pin": "A1",
				"x": -3,
				"y": 3,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A2",
				"x": -2.5,
				"y": 3,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A3",
				"x": -2,
				"y": 3,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A4",
				"x": -1.5,
				"y": 3,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A5",
				"x": -1,
				"y": 3,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A6",
				"x": -.5,
				"y": 3,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A7",
				"x": 0,
				"y": 3,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A8",
				"x": .5,
				"y": 3,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A9",
				"x": 1,
				"y": 3,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A10",
				"x": 1.5,
				"y": 3,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A11",
				"x": 2,
				"y": 3,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A12",
				"x": 2.5,
				"y": 3,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A13",
				"x": 3,
				"y": 3,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B1",
				"x": -3,
				"y": 2.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B2",
				"x": -2.5,
				"y": 2.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B3",
				"x": -2,
				"y": 2.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B4",
				"x": -1.5,
				"y": 2.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B5",
				"x": -1,
				"y": 2.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B6",
				"x": -.5,
				"y": 2.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B7",
				"x": 0,
				"y": 2.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B8",
				"x": .5,
				"y": 2.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B9",
				"x": 1,
				"y": 2.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B10",
				"x": 1.5,
				"y": 2.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B11",
				"x": 2,
				"y": 2.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B12",
				"x": 2.5,
				"y": 2.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B13",
				"x": 3,
				"y": 2.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C1",
				"x": -3,
				"y": 2,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C2",
				"x": -2.5,
				"y": 2,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C3",
				"x": -2,
				"y": 2,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C4",
				"x": -1.5,
				"y": 2,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C5",
				"x": -1,
				"y": 2,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C6",
				"x": -.5,
				"y": 2,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C7",
				"x": 0,
				"y": 2,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C8",
				"x": .5,
				"y": 2,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C9",
				"x": 1,
				"y": 2,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C10",
				"x": 1.5,
				"y": 2,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C11",
				"x": 2,
				"y": 2,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C12",
				"x": 2.5,
				"y": 2,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C13",
				"x": 3,
				"y": 2,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D1",
				"x": -3,
				"y": 1.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D2",
				"x": -2.5,
				"y": 1.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D3",
				"x": -2,
				"y": 1.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D4",
				"x": -1.5,
				"y": 1.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D5",
				"x": -1,
				"y": 1.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D6",
				"x": -.5,
				"y": 1.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D7",
				"x": 0,
				"y": 1.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D8",
				"x": .5,
				"y": 1.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D9",
				"x": 1,
				"y": 1.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D10",
				"x": 1.5,
				"y": 1.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D11",
				"x": 2,
				"y": 1.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D12",
				"x": 2.5,
				"y": 1.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D13",
				"x": 3,
				"y": 1.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E1",
				"x": -3,
				"y": 1,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E2",
				"x": -2.5,
				"y": 1,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E3",
				"x": -2,
				"y": 1,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E4",
				"x": -1.5,
				"y": 1,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E10",
				"x": 1.5,
				"y": 1,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E11",
				"x": 2,
				"y": 1,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E12",
				"x": 2.5,
				"y": 1,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E13",
				"x": 3,
				"y": 1,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F1",
				"x": -3,
				"y": .5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F2",
				"x": -2.5,
				"y": .5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F3",
				"x": -2,
				"y": .5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F4",
				"x": -1.5,
				"y": .5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F10",
				"x": 1.5,
				"y": .5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F11",
				"x": 2,
				"y": .5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F12",
				"x": 2.5,
				"y": .5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F13",
				"x": 3,
				"y": .5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G1",
				"x": -3,
				"y": -0,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G2",
				"x": -2.5,
				"y": -0,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G3",
				"x": -2,
				"y": -0,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G4",
				"x": -1.5,
				"y": -0,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G10",
				"x": 1.5,
				"y": -0,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G11",
				"x": 2,
				"y": -0,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G12",
				"x": 2.5,
				"y": -0,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G13",
				"x": 3,
				"y": -0,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H1",
				"x": -3,
				"y": -.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H2",
				"x": -2.5,
				"y": -.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H3",
				"x": -2,
				"y": -.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H4",
				"x": -1.5,
				"y": -.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H10",
				"x": 1.5,
				"y": -.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H11",
				"x": 2,
				"y": -.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H12",
				"x": 2.5,
				"y": -.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H13",
				"x": 3,
				"y": -.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J1",
				"x": -3,
				"y": -1,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J2",
				"x": -2.5,
				"y": -1,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J3",
				"x": -2,
				"y": -1,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J4",
				"x": -1.5,
				"y": -1,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J10",
				"x": 1.5,
				"y": -1,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J11",
				"x": 2,
				"y": -1,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J12",
				"x": 2.5,
				"y": -1,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J13",
				"x": 3,
				"y": -1,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K1",
				"x": -3,
				"y": -1.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K2",
				"x": -2.5,
				"y": -1.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K3",
				"x": -2,
				"y": -1.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K4",
				"x": -1.5,
				"y": -1.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K5",
				"x": -1,
				"y": -1.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K6",
				"x": -.5,
				"y": -1.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K7",
				"x": 0,
				"y": -1.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K8",
				"x": .5,
				"y": -1.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K9",
				"x": 1,
				"y": -1.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K10",
				"x": 1.5,
				"y": -1.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K11",
				"x": 2,
				"y": -1.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K12",
				"x": 2.5,
				"y": -1.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K13",
				"x": 3,
				"y": -1.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L1",
				"x": -3,
				"y": -2,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L2",
				"x": -2.5,
				"y": -2,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L3",
				"x": -2,
				"y": -2,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L4",
				"x": -1.5,
				"y": -2,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L5",
				"x": -1,
				"y": -2,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L6",
				"x": -.5,
				"y": -2,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L7",
				"x": 0,
				"y": -2,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L8",
				"x": .5,
				"y": -2,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L9",
				"x": 1,
				"y": -2,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L10",
				"x": 1.5,
				"y": -2,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L11",
				"x": 2,
				"y": -2,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L12",
				"x": 2.5,
				"y": -2,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L13",
				"x": 3,
				"y": -2,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M1",
				"x": -3,
				"y": -2.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M2",
				"x": -2.5,
				"y": -2.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M3",
				"x": -2,
				"y": -2.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M4",
				"x": -1.5,
				"y": -2.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M5",
				"x": -1,
				"y": -2.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M6",
				"x": -.5,
				"y": -2.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M7",
				"x": 0,
				"y": -2.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M8",
				"x": .5,
				"y": -2.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M9",
				"x": 1,
				"y": -2.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M10",
				"x": 1.5,
				"y": -2.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M11",
				"x": 2,
				"y": -2.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M12",
				"x": 2.5,
				"y": -2.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M13",
				"x": 3,
				"y": -2.5,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "N1",
				"x": -3,
				"y": -3,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "N2",
				"x": -2.5,
				"y": -3,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "N3",
				"x": -2,
				"y": -3,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "N4",
				"x": -1.5,
				"y": -3,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "N5",
				"x": -1,
				"y": -3,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "N6",
				"x": -.5,
				"y": -3,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "N7",
				"x": 0,
				"y": -3,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "N8",
				"x": .5,
				"y": -3,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "N9",
				"x": 1,
				"y": -3,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "N10",
				"x": 1.5,
				"y": -3,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "N11",
				"x": 2,
				"y": -3,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "N12",
				"x": 2.5,
				"y": -3,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "N13",
				"x": 3,
				"y": -3,
				"w": .25,
				"h": .25,
				"shape": "circle",
				"type": "smd"
			}
		],
		"body": {
			"w": 7,
			"h": 7,
			"z": 1.2,
			"kind": "qfn"
		},
		"courtyard": {
			"w": 9,
			"h": 9
		}
	},
	{
		"id": "BGA-256_16x16_P1.0",
		"description": "BGA-256 17x17mm, 1.0mm pitch (FPGA/MPU). Balls named by row letter + column number (A1 top-left). Needs 4+ layers; 0.5mm pitch parts need via-in-pad/HDI that most budget fabs do not offer. [from KiCad BGA-256_17.0x17.0mm_Layout16x16_P1.0mm_Ball0.5mm_Pad0.4mm_NSMD]",
		"mount": "smd",
		"pads": [
			{
				"pin": "A1",
				"x": -7.5,
				"y": 7.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A2",
				"x": -6.5,
				"y": 7.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A3",
				"x": -5.5,
				"y": 7.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A4",
				"x": -4.5,
				"y": 7.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A5",
				"x": -3.5,
				"y": 7.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A6",
				"x": -2.5,
				"y": 7.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A7",
				"x": -1.5,
				"y": 7.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A8",
				"x": -.5,
				"y": 7.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A9",
				"x": .5,
				"y": 7.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A10",
				"x": 1.5,
				"y": 7.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A11",
				"x": 2.5,
				"y": 7.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A12",
				"x": 3.5,
				"y": 7.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A13",
				"x": 4.5,
				"y": 7.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A14",
				"x": 5.5,
				"y": 7.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A15",
				"x": 6.5,
				"y": 7.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "A16",
				"x": 7.5,
				"y": 7.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B1",
				"x": -7.5,
				"y": 6.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B2",
				"x": -6.5,
				"y": 6.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B3",
				"x": -5.5,
				"y": 6.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B4",
				"x": -4.5,
				"y": 6.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B5",
				"x": -3.5,
				"y": 6.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B6",
				"x": -2.5,
				"y": 6.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B7",
				"x": -1.5,
				"y": 6.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B8",
				"x": -.5,
				"y": 6.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B9",
				"x": .5,
				"y": 6.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B10",
				"x": 1.5,
				"y": 6.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B11",
				"x": 2.5,
				"y": 6.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B12",
				"x": 3.5,
				"y": 6.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B13",
				"x": 4.5,
				"y": 6.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B14",
				"x": 5.5,
				"y": 6.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B15",
				"x": 6.5,
				"y": 6.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "B16",
				"x": 7.5,
				"y": 6.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C1",
				"x": -7.5,
				"y": 5.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C2",
				"x": -6.5,
				"y": 5.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C3",
				"x": -5.5,
				"y": 5.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C4",
				"x": -4.5,
				"y": 5.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C5",
				"x": -3.5,
				"y": 5.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C6",
				"x": -2.5,
				"y": 5.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C7",
				"x": -1.5,
				"y": 5.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C8",
				"x": -.5,
				"y": 5.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C9",
				"x": .5,
				"y": 5.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C10",
				"x": 1.5,
				"y": 5.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C11",
				"x": 2.5,
				"y": 5.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C12",
				"x": 3.5,
				"y": 5.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C13",
				"x": 4.5,
				"y": 5.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C14",
				"x": 5.5,
				"y": 5.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C15",
				"x": 6.5,
				"y": 5.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "C16",
				"x": 7.5,
				"y": 5.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D1",
				"x": -7.5,
				"y": 4.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D2",
				"x": -6.5,
				"y": 4.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D3",
				"x": -5.5,
				"y": 4.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D4",
				"x": -4.5,
				"y": 4.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D5",
				"x": -3.5,
				"y": 4.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D6",
				"x": -2.5,
				"y": 4.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D7",
				"x": -1.5,
				"y": 4.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D8",
				"x": -.5,
				"y": 4.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D9",
				"x": .5,
				"y": 4.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D10",
				"x": 1.5,
				"y": 4.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D11",
				"x": 2.5,
				"y": 4.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D12",
				"x": 3.5,
				"y": 4.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D13",
				"x": 4.5,
				"y": 4.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D14",
				"x": 5.5,
				"y": 4.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D15",
				"x": 6.5,
				"y": 4.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "D16",
				"x": 7.5,
				"y": 4.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E1",
				"x": -7.5,
				"y": 3.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E2",
				"x": -6.5,
				"y": 3.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E3",
				"x": -5.5,
				"y": 3.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E4",
				"x": -4.5,
				"y": 3.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E5",
				"x": -3.5,
				"y": 3.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E6",
				"x": -2.5,
				"y": 3.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E7",
				"x": -1.5,
				"y": 3.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E8",
				"x": -.5,
				"y": 3.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E9",
				"x": .5,
				"y": 3.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E10",
				"x": 1.5,
				"y": 3.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E11",
				"x": 2.5,
				"y": 3.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E12",
				"x": 3.5,
				"y": 3.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E13",
				"x": 4.5,
				"y": 3.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E14",
				"x": 5.5,
				"y": 3.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E15",
				"x": 6.5,
				"y": 3.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "E16",
				"x": 7.5,
				"y": 3.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F1",
				"x": -7.5,
				"y": 2.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F2",
				"x": -6.5,
				"y": 2.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F3",
				"x": -5.5,
				"y": 2.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F4",
				"x": -4.5,
				"y": 2.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F5",
				"x": -3.5,
				"y": 2.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F6",
				"x": -2.5,
				"y": 2.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F7",
				"x": -1.5,
				"y": 2.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F8",
				"x": -.5,
				"y": 2.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F9",
				"x": .5,
				"y": 2.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F10",
				"x": 1.5,
				"y": 2.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F11",
				"x": 2.5,
				"y": 2.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F12",
				"x": 3.5,
				"y": 2.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F13",
				"x": 4.5,
				"y": 2.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F14",
				"x": 5.5,
				"y": 2.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F15",
				"x": 6.5,
				"y": 2.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "F16",
				"x": 7.5,
				"y": 2.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G1",
				"x": -7.5,
				"y": 1.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G2",
				"x": -6.5,
				"y": 1.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G3",
				"x": -5.5,
				"y": 1.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G4",
				"x": -4.5,
				"y": 1.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G5",
				"x": -3.5,
				"y": 1.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G6",
				"x": -2.5,
				"y": 1.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G7",
				"x": -1.5,
				"y": 1.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G8",
				"x": -.5,
				"y": 1.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G9",
				"x": .5,
				"y": 1.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G10",
				"x": 1.5,
				"y": 1.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G11",
				"x": 2.5,
				"y": 1.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G12",
				"x": 3.5,
				"y": 1.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G13",
				"x": 4.5,
				"y": 1.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G14",
				"x": 5.5,
				"y": 1.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G15",
				"x": 6.5,
				"y": 1.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "G16",
				"x": 7.5,
				"y": 1.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H1",
				"x": -7.5,
				"y": .5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H2",
				"x": -6.5,
				"y": .5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H3",
				"x": -5.5,
				"y": .5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H4",
				"x": -4.5,
				"y": .5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H5",
				"x": -3.5,
				"y": .5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H6",
				"x": -2.5,
				"y": .5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H7",
				"x": -1.5,
				"y": .5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H8",
				"x": -.5,
				"y": .5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H9",
				"x": .5,
				"y": .5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H10",
				"x": 1.5,
				"y": .5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H11",
				"x": 2.5,
				"y": .5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H12",
				"x": 3.5,
				"y": .5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H13",
				"x": 4.5,
				"y": .5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H14",
				"x": 5.5,
				"y": .5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H15",
				"x": 6.5,
				"y": .5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "H16",
				"x": 7.5,
				"y": .5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J1",
				"x": -7.5,
				"y": -.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J2",
				"x": -6.5,
				"y": -.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J3",
				"x": -5.5,
				"y": -.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J4",
				"x": -4.5,
				"y": -.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J5",
				"x": -3.5,
				"y": -.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J6",
				"x": -2.5,
				"y": -.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J7",
				"x": -1.5,
				"y": -.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J8",
				"x": -.5,
				"y": -.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J9",
				"x": .5,
				"y": -.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J10",
				"x": 1.5,
				"y": -.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J11",
				"x": 2.5,
				"y": -.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J12",
				"x": 3.5,
				"y": -.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J13",
				"x": 4.5,
				"y": -.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J14",
				"x": 5.5,
				"y": -.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J15",
				"x": 6.5,
				"y": -.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "J16",
				"x": 7.5,
				"y": -.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K1",
				"x": -7.5,
				"y": -1.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K2",
				"x": -6.5,
				"y": -1.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K3",
				"x": -5.5,
				"y": -1.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K4",
				"x": -4.5,
				"y": -1.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K5",
				"x": -3.5,
				"y": -1.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K6",
				"x": -2.5,
				"y": -1.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K7",
				"x": -1.5,
				"y": -1.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K8",
				"x": -.5,
				"y": -1.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K9",
				"x": .5,
				"y": -1.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K10",
				"x": 1.5,
				"y": -1.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K11",
				"x": 2.5,
				"y": -1.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K12",
				"x": 3.5,
				"y": -1.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K13",
				"x": 4.5,
				"y": -1.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K14",
				"x": 5.5,
				"y": -1.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K15",
				"x": 6.5,
				"y": -1.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "K16",
				"x": 7.5,
				"y": -1.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L1",
				"x": -7.5,
				"y": -2.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L2",
				"x": -6.5,
				"y": -2.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L3",
				"x": -5.5,
				"y": -2.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L4",
				"x": -4.5,
				"y": -2.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L5",
				"x": -3.5,
				"y": -2.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L6",
				"x": -2.5,
				"y": -2.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L7",
				"x": -1.5,
				"y": -2.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L8",
				"x": -.5,
				"y": -2.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L9",
				"x": .5,
				"y": -2.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L10",
				"x": 1.5,
				"y": -2.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L11",
				"x": 2.5,
				"y": -2.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L12",
				"x": 3.5,
				"y": -2.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L13",
				"x": 4.5,
				"y": -2.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L14",
				"x": 5.5,
				"y": -2.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L15",
				"x": 6.5,
				"y": -2.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "L16",
				"x": 7.5,
				"y": -2.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M1",
				"x": -7.5,
				"y": -3.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M2",
				"x": -6.5,
				"y": -3.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M3",
				"x": -5.5,
				"y": -3.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M4",
				"x": -4.5,
				"y": -3.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M5",
				"x": -3.5,
				"y": -3.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M6",
				"x": -2.5,
				"y": -3.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M7",
				"x": -1.5,
				"y": -3.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M8",
				"x": -.5,
				"y": -3.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M9",
				"x": .5,
				"y": -3.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M10",
				"x": 1.5,
				"y": -3.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M11",
				"x": 2.5,
				"y": -3.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M12",
				"x": 3.5,
				"y": -3.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M13",
				"x": 4.5,
				"y": -3.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M14",
				"x": 5.5,
				"y": -3.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M15",
				"x": 6.5,
				"y": -3.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "M16",
				"x": 7.5,
				"y": -3.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "N1",
				"x": -7.5,
				"y": -4.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "N2",
				"x": -6.5,
				"y": -4.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "N3",
				"x": -5.5,
				"y": -4.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "N4",
				"x": -4.5,
				"y": -4.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "N5",
				"x": -3.5,
				"y": -4.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "N6",
				"x": -2.5,
				"y": -4.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "N7",
				"x": -1.5,
				"y": -4.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "N8",
				"x": -.5,
				"y": -4.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "N9",
				"x": .5,
				"y": -4.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "N10",
				"x": 1.5,
				"y": -4.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "N11",
				"x": 2.5,
				"y": -4.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "N12",
				"x": 3.5,
				"y": -4.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "N13",
				"x": 4.5,
				"y": -4.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "N14",
				"x": 5.5,
				"y": -4.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "N15",
				"x": 6.5,
				"y": -4.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "N16",
				"x": 7.5,
				"y": -4.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "P1",
				"x": -7.5,
				"y": -5.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "P2",
				"x": -6.5,
				"y": -5.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "P3",
				"x": -5.5,
				"y": -5.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "P4",
				"x": -4.5,
				"y": -5.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "P5",
				"x": -3.5,
				"y": -5.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "P6",
				"x": -2.5,
				"y": -5.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "P7",
				"x": -1.5,
				"y": -5.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "P8",
				"x": -.5,
				"y": -5.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "P9",
				"x": .5,
				"y": -5.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "P10",
				"x": 1.5,
				"y": -5.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "P11",
				"x": 2.5,
				"y": -5.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "P12",
				"x": 3.5,
				"y": -5.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "P13",
				"x": 4.5,
				"y": -5.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "P14",
				"x": 5.5,
				"y": -5.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "P15",
				"x": 6.5,
				"y": -5.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "P16",
				"x": 7.5,
				"y": -5.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "R1",
				"x": -7.5,
				"y": -6.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "R2",
				"x": -6.5,
				"y": -6.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "R3",
				"x": -5.5,
				"y": -6.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "R4",
				"x": -4.5,
				"y": -6.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "R5",
				"x": -3.5,
				"y": -6.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "R6",
				"x": -2.5,
				"y": -6.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "R7",
				"x": -1.5,
				"y": -6.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "R8",
				"x": -.5,
				"y": -6.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "R9",
				"x": .5,
				"y": -6.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "R10",
				"x": 1.5,
				"y": -6.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "R11",
				"x": 2.5,
				"y": -6.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "R12",
				"x": 3.5,
				"y": -6.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "R13",
				"x": 4.5,
				"y": -6.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "R14",
				"x": 5.5,
				"y": -6.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "R15",
				"x": 6.5,
				"y": -6.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "R16",
				"x": 7.5,
				"y": -6.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "T1",
				"x": -7.5,
				"y": -7.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "T2",
				"x": -6.5,
				"y": -7.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "T3",
				"x": -5.5,
				"y": -7.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "T4",
				"x": -4.5,
				"y": -7.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "T5",
				"x": -3.5,
				"y": -7.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "T6",
				"x": -2.5,
				"y": -7.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "T7",
				"x": -1.5,
				"y": -7.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "T8",
				"x": -.5,
				"y": -7.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "T9",
				"x": .5,
				"y": -7.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "T10",
				"x": 1.5,
				"y": -7.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "T11",
				"x": 2.5,
				"y": -7.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "T12",
				"x": 3.5,
				"y": -7.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "T13",
				"x": 4.5,
				"y": -7.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "T14",
				"x": 5.5,
				"y": -7.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "T15",
				"x": 6.5,
				"y": -7.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			},
			{
				"pin": "T16",
				"x": 7.5,
				"y": -7.5,
				"w": .4,
				"h": .4,
				"shape": "circle",
				"type": "smd"
			}
		],
		"body": {
			"w": 17,
			"h": 17,
			"z": 1.2,
			"kind": "qfn"
		},
		"courtyard": {
			"w": 19,
			"h": 19
		}
	},
	{
		"id": "ESP32-C6-MINI-1",
		"description": "ESP32-C6-MINI-1 module 13.2x16.6mm (Wi-Fi 6 + BLE 5 + 802.15.4, PCB antenna). Pins by number or by name (IO0..IO23, EN, 3V3, RXD0/TXD0 etc., see pad names). Antenna end must face the board edge; keep copper out of the antenna area. [from KiCad ESP32-C6-MINI-1] Pin functions: 3=3V3, 5=IO2, 6=IO3, 8=EN, 9=IO4, 10=IO5, 12=IO0, 13=IO1, 15=IO6, 16=IO7, 17=IO12, 18=IO13, 19=IO14, 20=IO15, 22=IO8, 23=IO9, 24=IO18, 25=IO19, 26=IO20, 27=IO21, 28=IO22, 29=IO23, 30=RXD0, 31=TXD0, GND (several pads, one pin).",
		"mount": "smd",
		"pads": [
			{
				"pin": "GND",
				"x": -5.9,
				"y": 1.3,
				"w": .8,
				"h": .4,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "GND",
				"x": -5.9,
				"y": .5,
				"w": .8,
				"h": .4,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "3",
				"x": -5.9,
				"y": -.3,
				"w": .8,
				"h": .4,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "4",
				"x": -5.9,
				"y": -1.1,
				"w": .8,
				"h": .4,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "5",
				"x": -5.9,
				"y": -1.9,
				"w": .8,
				"h": .4,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "6",
				"x": -5.9,
				"y": -2.7,
				"w": .8,
				"h": .4,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "7",
				"x": -5.9,
				"y": -3.5,
				"w": .8,
				"h": .4,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "8",
				"x": -5.9,
				"y": -4.3,
				"w": .8,
				"h": .4,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "9",
				"x": -5.9,
				"y": -5.1,
				"w": .8,
				"h": .4,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "10",
				"x": -5.9,
				"y": -5.9,
				"w": .8,
				"h": .4,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "GND",
				"x": -5.9,
				"y": -6.7,
				"w": .8,
				"h": .4,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "12",
				"x": -4.8,
				"y": -7.6,
				"w": .4,
				"h": .8,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "13",
				"x": -4,
				"y": -7.6,
				"w": .4,
				"h": .8,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "GND",
				"x": -3.2,
				"y": -7.6,
				"w": .4,
				"h": .8,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "15",
				"x": -2.4,
				"y": -7.6,
				"w": .4,
				"h": .8,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "16",
				"x": -1.6,
				"y": -7.6,
				"w": .4,
				"h": .8,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "17",
				"x": -.8,
				"y": -7.6,
				"w": .4,
				"h": .8,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "18",
				"x": 0,
				"y": -7.6,
				"w": .4,
				"h": .8,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "19",
				"x": .8,
				"y": -7.6,
				"w": .4,
				"h": .8,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "20",
				"x": 1.6,
				"y": -7.6,
				"w": .4,
				"h": .8,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "21",
				"x": 2.4,
				"y": -7.6,
				"w": .4,
				"h": .8,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "22",
				"x": 3.2,
				"y": -7.6,
				"w": .4,
				"h": .8,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "23",
				"x": 4,
				"y": -7.6,
				"w": .4,
				"h": .8,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "24",
				"x": 4.8,
				"y": -7.6,
				"w": .4,
				"h": .8,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "25",
				"x": 5.9,
				"y": -6.7,
				"w": .8,
				"h": .4,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "26",
				"x": 5.9,
				"y": -5.9,
				"w": .8,
				"h": .4,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "27",
				"x": 5.9,
				"y": -5.1,
				"w": .8,
				"h": .4,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "28",
				"x": 5.9,
				"y": -4.3,
				"w": .8,
				"h": .4,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "29",
				"x": 5.9,
				"y": -3.5,
				"w": .8,
				"h": .4,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "30",
				"x": 5.9,
				"y": -2.7,
				"w": .8,
				"h": .4,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "31",
				"x": 5.9,
				"y": -1.9,
				"w": .8,
				"h": .4,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "32",
				"x": 5.9,
				"y": -1.1,
				"w": .8,
				"h": .4,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "33",
				"x": 5.9,
				"y": -.3,
				"w": .8,
				"h": .4,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "34",
				"x": 5.9,
				"y": .5,
				"w": .8,
				"h": .4,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "35",
				"x": 5.9,
				"y": 1.3,
				"w": .8,
				"h": .4,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "GND",
				"x": 4.8,
				"y": 2.2,
				"w": .4,
				"h": .8,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "GND",
				"x": 4,
				"y": 2.2,
				"w": .4,
				"h": .8,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "GND",
				"x": 3.2,
				"y": 2.2,
				"w": .4,
				"h": .8,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "GND",
				"x": 2.4,
				"y": 2.2,
				"w": .4,
				"h": .8,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "GND",
				"x": 1.6,
				"y": 2.2,
				"w": .4,
				"h": .8,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "GND",
				"x": .8,
				"y": 2.2,
				"w": .4,
				"h": .8,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "GND",
				"x": 0,
				"y": 2.2,
				"w": .4,
				"h": .8,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "GND",
				"x": -.8,
				"y": 2.2,
				"w": .4,
				"h": .8,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "GND",
				"x": -1.6,
				"y": 2.2,
				"w": .4,
				"h": .8,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "GND",
				"x": -2.4,
				"y": 2.2,
				"w": .4,
				"h": .8,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "GND",
				"x": -3.2,
				"y": 2.2,
				"w": .4,
				"h": .8,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "GND",
				"x": -4,
				"y": 2.2,
				"w": .4,
				"h": .8,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "GND",
				"x": -4.8,
				"y": 2.2,
				"w": .4,
				"h": .8,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "GND",
				"x": -1.975,
				"y": -.725,
				"w": 1.45,
				"h": 1.45,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "GND",
				"x": -1.975,
				"y": -2.7,
				"w": 1.45,
				"h": 1.45,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "GND",
				"x": -1.975,
				"y": -4.675,
				"w": 1.45,
				"h": 1.45,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "GND",
				"x": 0,
				"y": -.725,
				"w": 1.45,
				"h": 1.45,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "GND",
				"x": 0,
				"y": -2.7,
				"w": 1.45,
				"h": 1.45,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "GND",
				"x": 0,
				"y": -4.675,
				"w": 1.45,
				"h": 1.45,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "GND",
				"x": 1.975,
				"y": -.725,
				"w": 1.45,
				"h": 1.45,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "GND",
				"x": 1.975,
				"y": -2.7,
				"w": 1.45,
				"h": 1.45,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "GND",
				"x": 1.975,
				"y": -4.675,
				"w": 1.45,
				"h": 1.45,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "GND",
				"x": 5.95,
				"y": 2.25,
				"w": .7,
				"h": .7,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "GND",
				"x": 5.95,
				"y": -7.65,
				"w": .7,
				"h": .7,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "GND",
				"x": -5.95,
				"y": -7.65,
				"w": .7,
				"h": .7,
				"shape": "rect",
				"type": "smd"
			},
			{
				"pin": "GND",
				"x": -5.95,
				"y": 2.25,
				"w": .7,
				"h": .7,
				"shape": "rect",
				"type": "smd"
			}
		],
		"body": {
			"w": 13.2,
			"h": 16.6,
			"z": 2.4,
			"kind": "module"
		},
		"courtyard": {
			"w": 43.2,
			"h": 31.85,
			"cy": 7.375
		},
		"edge": "top",
		"bridgedPins": ["GND"],
		"aliases": {
			"3V3": "3",
			"IO2": "5",
			"IO3": "6",
			"EN": "8",
			"IO4": "9",
			"IO5": "10",
			"IO0": "12",
			"IO1": "13",
			"IO6": "15",
			"IO7": "16",
			"IO12": "17",
			"IO13": "18",
			"IO14": "19",
			"IO15": "20",
			"IO8": "22",
			"IO9": "23",
			"IO18": "24",
			"IO19": "25",
			"IO20": "26",
			"IO21": "27",
			"IO22": "28",
			"IO23": "29",
			"RXD0": "30",
			"TXD0": "31"
		}
	}
];
// src/footprints.ts
const fps = [];
const add = (f) => {
	const pins = new Set(f.pads.filter((p) => p.type !== "npth").map((p) => p.pin));
	fps.push({
		...f,
		pinCount: pins.size
	});
};
const smd = (pin, x, y, w, h, shape = "rect") => ({
	pin,
	x,
	y,
	w,
	h,
	shape,
	type: "smd"
});
const tht = (pin, x, y, w, h, drill, shape = "circle") => ({
	pin,
	x,
	y,
	w,
	h,
	shape,
	type: "tht",
	drill
});
function chip(id, desc, dx, pw, ph, bw, bh, bz, kind, color, aliases) {
	add({
		id,
		description: desc,
		mount: "smd",
		pads: [smd("1", -dx, 0, pw, ph), smd("2", dx, 0, pw, ph)],
		body: {
			w: bw,
			h: bh,
			z: bz,
			kind,
			color
		},
		courtyard: {
			w: 2 * dx + pw + .5,
			h: Math.max(ph, bh) + .5
		},
		aliases
	});
}
const sizes = [
	[
		"0402",
		.51,
		.54,
		.64,
		1,
		.5
	],
	[
		"0603",
		.825,
		.8,
		.95,
		1.6,
		.8
	],
	[
		"0805",
		.9125,
		1.025,
		1.4,
		2,
		1.25
	],
	[
		"1206",
		1.4625,
		1.125,
		1.75,
		3.2,
		1.6
	]
];
for (const [n, dx, pw, ph, bw, bh] of sizes) {
	chip(`R_${n}`, `Resistor ${n} SMD. Pins 1,2.`, dx, pw, ph, bw, bh, .45, "chip", 1710618);
	chip(`C_${n}`, `Ceramic capacitor ${n} SMD. Pins 1,2.`, dx, pw, ph, bw, bh, n === "0402" ? .5 : .8, "chip", 11569232);
}
chip("L_0805", "Inductor / ferrite bead 0805. Pins 1,2.", .9125, 1.025, 1.4, 2, 1.25, .8, "chip", 3355443);
chip("L_1210", "Power inductor 1210. Pins 1,2.", 1.5, 1.15, 2.7, 3.2, 2.5, 1.6, "chip", 3355443);
chip("F_1206", "Fuse / PTC 1206. Pins 1,2.", 1.4625, 1.125, 1.75, 3.2, 1.6, .8, "chip", 2911788);
for (const n of ["0603", "0805"]) {
	const s = sizes.find((x) => x[0] === n);
	chip(`LED_${n}`, `LED ${n} SMD. Pin 1 = K (cathode), pin 2 = A (anode). Aliases K, A.`, s[1], s[2], s[3], s[4], s[5], .6, "led", 16724016, {
		K: "1",
		A: "2"
	});
}
chip("D_SOD-123", "Diode SOD-123 (1N4148W, Schottky B5819W, Zener). Pin 1 = K (cathode), pin 2 = A. Aliases K, A.", 1.65, .9, 1.2, 2.7, 1.6, 1.1, "diode", 1118481, {
	K: "1",
	A: "2"
});
chip("D_SMA", "Diode SMA/DO-214AC (SS34, M7, SMAJ TVS). Pin 1 = K (cathode), pin 2 = A. Aliases K, A.", 2, 2.5, 1.7, 4.4, 2.6, 2.2, "diode", 1118481, {
	K: "1",
	A: "2"
});
add({
	id: "SOT-23",
	mount: "smd",
	jlcRotation: 180,
	description: "SOT-23-3. Pins 1,2 on one side, 3 opposite. MOSFET (AO3400/2N7002): 1=G, 2=S, 3=D. BJT (MMBT3904): 1=B, 2=E, 3=C. LDO/regulator pinouts vary - follow datasheet.",
	pads: [
		smd("1", -1.1, .95, 1.325, .6),
		smd("2", -1.1, -.95, 1.325, .6),
		smd("3", 1.1, 0, 1.325, .6)
	],
	body: {
		w: 1.4,
		h: 3,
		z: 1.1,
		kind: "sot"
	},
	courtyard: {
		w: 3.9,
		h: 3.6
	},
	aliases: {
		G: "1",
		S: "2",
		D: "3",
		B: "1",
		E: "2",
		C: "3"
	}
});
for (const n of [5, 6]) {
	const pads = [];
	(n === 5 ? [
		.95,
		0,
		-.95
	] : [
		.95,
		0,
		-.95
	]).forEach((y, i) => pads.push(smd(String(i + 1), -1.1375, y, 1.325, .6)));
	(n === 5 ? [-.95, .95] : [
		-.95,
		0,
		.95
	]).forEach((y, i) => pads.push(smd(String(4 + i), 1.1375, y, 1.325, .6)));
	add({
		id: `SOT-23-${n}`,
		mount: "smd",
		jlcRotation: 180,
		description: n === 5 ? "SOT-23-5. Pins 1-3 left side top-to-bottom, 4-5 right side bottom-to-top. AP2112K-3.3 LDO: 1=VIN 2=GND 3=EN 4=NC 5=VOUT." : "SOT-23-6. Pins 1-3 left side top-to-bottom, 4-6 right side bottom-to-top. USBLC6-2SC6 ESD: 1=IO1 2=GND 3=IO2 4=IO2 5=VBUS 6=IO1.",
		pads,
		body: {
			w: 1.6,
			h: 3,
			z: 1.1,
			kind: "sot"
		},
		courtyard: {
			w: 4,
			h: 3.6
		}
	});
}
add({
	id: "SOT-223",
	mount: "smd",
	jlcRotation: 180,
	description: "SOT-223 regulator. Pins 1,2,3 plus large tab which is ALSO pin 2. AMS1117-x.x: 1=GND/ADJ, 2=VOUT (and tab), 3=VIN.",
	pads: [
		smd("1", -3.15, 2.3, 2, 1.5),
		smd("2", -3.15, 0, 2, 1.5),
		smd("3", -3.15, -2.3, 2, 1.5),
		smd("2", 3.15, 0, 2, 3.8)
	],
	body: {
		w: 3.5,
		h: 6.5,
		z: 1.8,
		kind: "sot"
	},
	courtyard: {
		w: 8.8,
		h: 7.2
	},
	aliases: {
		GND: "1",
		ADJ: "1",
		VOUT: "2",
		VIN: "3"
	},
	bridgedPins: ["2"]
});
function dualRow(id, n, pitch, dx, pw, ph, bw, bh, desc, jlc = 270) {
	const half = n / 2;
	const pads = [];
	const y0 = (half - 1) * pitch / 2;
	for (let i = 0; i < half; i++) pads.push(smd(String(i + 1), -dx, y0 - i * pitch, pw, ph));
	for (let i = 0; i < half; i++) pads.push(smd(String(half + i + 1), dx, -y0 + i * pitch, pw, ph));
	add({
		id,
		mount: "smd",
		jlcRotation: jlc,
		description: desc,
		pads,
		body: {
			w: bw,
			h: bh,
			z: 1.5,
			kind: "ic"
		},
		courtyard: {
			w: 2 * dx + pw + .5,
			h: Math.max(bh, 2 * y0 + ph) + .5
		}
	});
}
dualRow("SOIC-8", 8, 1.27, 2.475, 1.95, .6, 3.9, 4.9, "SOIC-8 (NE555, op-amps LM358, EEPROM, MOSFET drivers). Pins 1-4 left top-to-bottom, 5-8 right bottom-to-top. NE555: 1=GND 2=TRIG 3=OUT 4=RESET 5=CTRL 6=THR 7=DIS 8=VCC.");
dualRow("SOIC-14", 14, 1.27, 2.475, 1.95, .6, 3.9, 8.65, "SOIC-14 (74HC logic, LM324). Pins 1-7 left, 8-14 right (counter-clockwise).");
dualRow("SOIC-16", 16, 1.27, 2.475, 1.95, .6, 3.9, 9.9, "SOIC-16 (CH340C USB-UART, 74HC595). CH340C: 1=GND 2=TXD 3=RXD 4=V3 5=UD+ 6=UD- 7..14 modem/NC (9=CTS 10=DSR 11=RI 12=DCD 13=DTR 14=RTS) 15=R232 16=VCC.");
dualRow("TSSOP-20", 20, .65, 2.8625, 1.475, .4, 4.4, 6.5, "TSSOP-20 (STM32F030F4, CH340G alt). Pins 1-10 left, 11-20 right (counter-clockwise).");
function qfp(id, n, pitch, d, pw, ph, body, desc) {
	const per = n / 4;
	const pads = [];
	const s0 = (per - 1) * pitch / 2;
	for (let i = 0; i < per; i++) pads.push(smd(String(i + 1), -d, s0 - i * pitch, pw, ph));
	for (let i = 0; i < per; i++) pads.push(smd(String(per + i + 1), -s0 + i * pitch, -d, ph, pw));
	for (let i = 0; i < per; i++) pads.push(smd(String(2 * per + i + 1), d, -s0 + i * pitch, pw, ph));
	for (let i = 0; i < per; i++) pads.push(smd(String(3 * per + i + 1), s0 - i * pitch, d, ph, pw));
	add({
		id,
		mount: "smd",
		jlcRotation: 270,
		description: desc,
		pads,
		body: {
			w: body,
			h: body,
			z: 1.4,
			kind: "qfp"
		},
		courtyard: {
			w: 2 * d + pw + .6,
			h: 2 * d + pw + .6
		}
	});
}
qfp("LQFP-32", 32, .8, 4.1625, 1.475, .55, 7, "LQFP-32 7x7 0.8mm (ATmega328P-AU). Pin 1 top-left, counter-clockwise. ATmega328P-AU: 1=PD3 2=PD4 3=GND 4=VCC 5=GND 6=VCC 7=PB6/XTAL1 8=PB7/XTAL2 9=PD5 10=PD6 11=PD7 12=PB0 13=PB1 14=PB2 15=PB3/MOSI 16=PB4/MISO 17=PB5/SCK 18=AVCC 19=ADC6 20=AREF 21=GND 22=ADC7 23=PC0 24=PC1 25=PC2 26=PC3 27=PC4/SDA 28=PC5/SCL 29=PC6/RESET 30=PD0/RXD 31=PD1/TXD 32=PD2.");
qfp("LQFP-48", 48, .5, 4.1625, 1.475, .3, 7, "LQFP-48 7x7 0.5mm (STM32F103C8T6, STM32F401). Pin 1 top-left, counter-clockwise. STM32F103C8: 1=VBAT 5=OSC_IN 6=OSC_OUT 7=NRST 8=VSSA 9=VDDA 10..17=PA0..PA7 18=PB0 19=PB1 20=PB2/BOOT1 21=PB10 22=PB11 23=VSS 24=VDD 25..28=PB12..PB15 29..32=PA8..PA11 33=PA12 34=PA13/SWDIO 35=VSS 36=VDD 37=PA14/SWCLK 38=PA15 39..43=PB3..PB7 44=BOOT0 45=PB8 46=PB9 47=VSS 48=VDD.");
function dip(n) {
	const half = n / 2;
	const pads = [];
	const y0 = (half - 1) * 2.54 / 2;
	for (let i = 0; i < half; i++) pads.push(tht(String(i + 1), -3.81, y0 - i * 2.54, 1.6, 1.6, .8, i === 0 ? "rect" : "oval"));
	for (let i = 0; i < half; i++) pads.push(tht(String(half + i + 1), 3.81, -y0 + i * 2.54, 1.6, 1.6, .8, "oval"));
	add({
		id: `DIP-${n}`,
		mount: "tht",
		pads,
		description: `DIP-${n} through-hole IC, 300mil. Pins 1-${half} left top-to-bottom, ${half + 1}-${n} right bottom-to-top.`,
		body: {
			w: 6.35,
			h: half * 2.54 + .3,
			z: 3.3,
			kind: "dip"
		},
		courtyard: {
			w: 9.6,
			h: half * 2.54 + .8
		}
	});
}
[
	8,
	14,
	16
].forEach(dip);
for (let n = 1; n <= 20; n++) {
	const pads = [];
	const y0 = (n - 1) * 2.54 / 2;
	for (let i = 0; i < n; i++) pads.push(tht(String(i + 1), 0, y0 - i * 2.54, 1.7, 1.7, 1, i === 0 ? "rect" : "oval"));
	add({
		id: `PinHeader_1x${String(n).padStart(2, "0")}`,
		mount: "tht",
		pads,
		description: `Male pin header 1x${n}, 2.54mm pitch. Pins 1..${n}.`,
		body: {
			w: 2.54,
			h: n * 2.54,
			z: 2.5,
			kind: "header"
		},
		courtyard: {
			w: 3,
			h: n * 2.54 + .5
		}
	});
}
for (let n = 2; n <= 20; n++) {
	const pads = [];
	const y0 = (n - 1) * 2.54 / 2;
	for (let i = 0; i < n; i++) {
		pads.push(tht(String(2 * i + 1), -1.27, y0 - i * 2.54, 1.7, 1.7, 1, i === 0 ? "rect" : "oval"));
		pads.push(tht(String(2 * i + 2), 1.27, y0 - i * 2.54, 1.7, 1.7, 1, "oval"));
	}
	add({
		id: `PinHeader_2x${String(n).padStart(2, "0")}`,
		mount: "tht",
		pads,
		description: `Male pin header 2x${n}, 2.54mm. Odd pins left column, even right; pin 1 top-left (2x03 = AVR ISP: 1=MISO 2=VCC 3=SCK 4=MOSI 5=RESET 6=GND).`,
		body: {
			w: 5.08,
			h: n * 2.54,
			z: 2.5,
			kind: "header"
		},
		courtyard: {
			w: 5.6,
			h: n * 2.54 + .5
		}
	});
}
for (let n = 2; n <= 6; n++) {
	const pads = [];
	const x0 = (n - 1) * 2 / 2;
	for (let i = 0; i < n; i++) pads.push(tht(String(i + 1), -x0 + i * 2, 0, 1.2, 1.75, .75, i === 0 ? "rect" : "oval"));
	add({
		id: `JST_PH_${n}`,
		mount: "tht",
		edge: "top",
		pads,
		description: `JST PH 2.0mm vertical connector, ${n} pins (B${n}B-PH-K). For LiPo batteries: pin 1 = +, pin 2 = -.`,
		body: {
			w: (n - 1) * 2 + 3.9,
			h: 4.5,
			z: 6,
			kind: "jst"
		},
		courtyard: {
			w: (n - 1) * 2 + 4.4,
			h: 5,
			cy: .8
		}
	});
}
for (let n = 2; n <= 4; n++) {
	const pads = [];
	const x0 = (n - 1) * 2.5 / 2;
	for (let i = 0; i < n; i++) pads.push(tht(String(i + 1), -x0 + i * 2.5, 0, 1.7, 2, .95, i === 0 ? "rect" : "oval"));
	add({
		id: `JST_XH_${n}`,
		mount: "tht",
		edge: "top",
		pads,
		description: `JST XH 2.5mm vertical connector, ${n} pins (B${n}B-XH-A).`,
		body: {
			w: (n - 1) * 2.5 + 4.9,
			h: 5.75,
			z: 7,
			kind: "jst"
		},
		courtyard: {
			w: (n - 1) * 2.5 + 5.4,
			h: 6.3,
			cy: .6
		}
	});
}
for (let n = 2; n <= 4; n++) {
	const pads = [];
	const x0 = (n - 1) * 5.08 / 2;
	for (let i = 0; i < n; i++) pads.push(tht(String(i + 1), -x0 + i * 5.08, 0, 2.6, 2.6, 1.3, i === 0 ? "rect" : "circle"));
	add({
		id: `TerminalBlock_5.08_${n}`,
		mount: "tht",
		edge: "top",
		pads,
		description: `Screw terminal block 5.08mm, ${n} positions. Pins 1..${n}. Wire entry faces board edge.`,
		body: {
			w: n * 5.08,
			h: 8,
			z: 10,
			kind: "terminal",
			color: 3050327
		},
		courtyard: {
			w: n * 5.08 + .6,
			h: 8.6,
			cy: .5
		}
	});
}
add({
	id: "SW_Tactile_6x6",
	mount: "tht",
	description: "6x6mm tactile push button THT. Pin 1 (two legs, connected) and pin 2 (two legs). Pressing connects 1-2.",
	pads: [
		tht("1", -3.25, 2.25, 2, 2, 1.1),
		tht("1", 3.25, 2.25, 2, 2, 1.1),
		tht("2", -3.25, -2.25, 2, 2, 1.1),
		tht("2", 3.25, -2.25, 2, 2, 1.1)
	],
	body: {
		w: 6,
		h: 6,
		z: 5,
		kind: "tactile"
	},
	courtyard: {
		w: 8.8,
		h: 7
	},
	bridgedPins: ["1", "2"]
});
add({
	id: "SW_SMD_5.1x5.1",
	mount: "smd",
	description: "SMD tactile switch 5.1x5.1mm 4-pad (TS-1187A). Pins 1,1 connected; pins 2,2 connected. Pressing connects 1-2.",
	pads: [
		smd("1", -3, 1.85, 1, .75),
		smd("1", 3, 1.85, 1, .75),
		smd("2", -3, -1.85, 1, .75),
		smd("2", 3, -1.85, 1, .75)
	],
	body: {
		w: 5.1,
		h: 5.1,
		z: 1.5,
		kind: "tactile"
	},
	courtyard: {
		w: 7.4,
		h: 5.8
	},
	bridgedPins: ["1", "2"]
});
add({
	id: "Crystal_HC49-US",
	mount: "tht",
	description: "Quartz crystal HC-49/US THT. Pins 1,2 (non-polar). Needs two load caps (e.g. 22pF) to GND.",
	pads: [tht("1", -2.44, 0, 1.5, 1.5, .8), tht("2", 2.44, 0, 1.5, 1.5, .8)],
	body: {
		w: 11,
		h: 4.65,
		z: 3.5,
		kind: "crystal"
	},
	courtyard: {
		w: 11.6,
		h: 5.2
	}
});
add({
	id: "Crystal_SMD_3225",
	mount: "smd",
	description: "SMD crystal 3.2x2.5mm 4-pad. Pins 1 and 3 are the crystal; pins 2 and 4 are case GND.",
	pads: [
		smd("1", -1.1, -.8, 1.4, 1.15),
		smd("2", 1.1, -.8, 1.4, 1.15),
		smd("3", 1.1, .8, 1.4, 1.15),
		smd("4", -1.1, .8, 1.4, 1.15)
	],
	body: {
		w: 3.2,
		h: 2.5,
		z: .8,
		kind: "crystal_smd"
	},
	courtyard: {
		w: 4.2,
		h: 3.4
	}
});
add({
	id: "CP_Radial_D5.0",
	mount: "tht",
	description: "Electrolytic capacitor radial 5mm diameter, 2mm pitch THT. Pin 1 = + , pin 2 = -.",
	pads: [tht("1", -1, 0, 1.6, 1.6, .8, "rect"), tht("2", 1, 0, 1.6, 1.6, .8)],
	body: {
		w: 5,
		h: 5,
		z: 11,
		kind: "cap_elec"
	},
	courtyard: {
		w: 5.6,
		h: 5.6
	},
	aliases: {
		"+": "1",
		"-": "2"
	}
});
add({
	id: "CP_Elec_6.3x5.8",
	mount: "smd",
	description: "SMD aluminium electrolytic capacitor 6.3x5.8mm. Pin 1 = +, pin 2 = -.",
	pads: [smd("1", -2.7, 0, 3.3, 1.6), smd("2", 2.7, 0, 3.3, 1.6)],
	body: {
		w: 6.6,
		h: 6.6,
		z: 5.8,
		kind: "cap_smd_elec"
	},
	courtyard: {
		w: 9,
		h: 7.2
	},
	aliases: {
		"+": "1",
		"-": "2"
	}
});
add({
	id: "TO-220-3_Vertical",
	mount: "tht",
	description: "TO-220 vertical THT (LM7805: 1=IN 2=GND 3=OUT; IRLZ44N MOSFET: 1=G 2=D 3=S).",
	pads: [
		tht("1", -2.54, 0, 1.9, 2, 1.1, "rect"),
		tht("2", 0, 0, 1.9, 2, 1.1, "oval"),
		tht("3", 2.54, 0, 1.9, 2, 1.1, "oval")
	],
	body: {
		w: 10,
		h: 4.5,
		z: 15,
		kind: "to220"
	},
	courtyard: {
		w: 10.6,
		h: 5,
		cy: .6
	}
});
add({
	id: "MountingHole_3.2mm_M3",
	mount: "tht",
	description: "M3 mounting hole (non-plated, 3.2mm). No pins. Place 4 of these for corners.",
	pads: [{
		pin: "H",
		x: 0,
		y: 0,
		w: 3.2,
		h: 3.2,
		shape: "circle",
		type: "npth",
		drill: 3.2
	}],
	body: {
		w: 3.2,
		h: 3.2,
		z: 0,
		kind: "hole"
	},
	courtyard: {
		w: 6.4,
		h: 6.4
	}
});
{
	const y = 4.045;
	const pads = [
		[
			"GND",
			-3.25,
			.6
		],
		[
			"VBUS",
			-2.45,
			.6
		],
		[
			"SBU2",
			-1.75,
			.3
		],
		[
			"CC1",
			-1.25,
			.3
		],
		[
			"D-",
			-.75,
			.3
		],
		[
			"D+",
			-.25,
			.3
		],
		[
			"D-",
			.25,
			.3
		],
		[
			"D+",
			.75,
			.3
		],
		[
			"SBU1",
			1.25,
			.3
		],
		[
			"CC2",
			1.75,
			.3
		],
		[
			"VBUS",
			2.45,
			.6
		],
		[
			"GND",
			3.25,
			.6
		]
	].map(([p, x, w]) => smd(p, x, y, w, 1.45));
	for (const sx of [-4.32, 4.32]) {
		pads.push({
			pin: "SHIELD",
			x: sx,
			y: 3.105,
			w: 1,
			h: 2.1,
			shape: "oval",
			type: "tht",
			slot: {
				w: .6,
				h: 1.7
			}
		});
		pads.push({
			pin: "SHIELD",
			x: sx,
			y: -1.075,
			w: 1,
			h: 1.6,
			shape: "oval",
			type: "tht",
			slot: {
				w: .6,
				h: 1.2
			}
		});
	}
	pads.push({
		pin: "NP",
		x: -2.89,
		y: 2.605,
		w: .65,
		h: .65,
		shape: "circle",
		type: "npth",
		drill: .65
	});
	pads.push({
		pin: "NP",
		x: 2.89,
		y: 2.605,
		w: .65,
		h: .65,
		shape: "circle",
		type: "npth",
		drill: .65
	});
	add({
		id: "USB_C_16P",
		mount: "smd",
		edge: "bottom",
		jlcRotation: 0,
		description: "USB Type-C receptacle 16-pin (USB 2.0), HRO TYPE-C-31-M-12 (LCSC C165948). Pin names: GND, VBUS, CC1, CC2, D+, D-, SBU1, SBU2, SHIELD. For a 5V sink: CC1 and CC2 each need their own 5.1k resistor to GND. Connect SHIELD to GND.",
		pads,
		body: {
			w: 8.94,
			h: 7.3,
			z: 3.2,
			kind: "usbc"
		},
		courtyard: {
			w: 10,
			h: 9.4,
			cy: .5
		},
		bridgedPins: ["SHIELD"]
	});
}
{
	const names = [
		"GND",
		"3V3",
		"EN",
		"SENSOR_VP",
		"SENSOR_VN",
		"IO34",
		"IO35",
		"IO32",
		"IO33",
		"IO25",
		"IO26",
		"IO27",
		"IO14",
		"IO12",
		"GND",
		"IO13",
		"SD2",
		"SD3",
		"CMD",
		"CLK",
		"SD0",
		"SD1",
		"IO15",
		"IO2",
		"IO0",
		"IO4",
		"IO16",
		"IO17",
		"IO5",
		"IO18",
		"IO19",
		"NC",
		"IO21",
		"RXD0",
		"TXD0",
		"IO22",
		"IO23",
		"GND"
	];
	const pads = [];
	const pid = (i) => names[i] === "GND" ? "GND" : String(i + 1);
	for (let i = 0; i < 14; i++) pads.push(smd(pid(i), -8.75, 5.26 - i * 1.27, 1.5, .9));
	for (let i = 0; i < 10; i++) pads.push(smd(pid(14 + i), -5.715 + i * 1.27, -12.5, .9, 1.5));
	for (let i = 0; i < 14; i++) pads.push(smd(pid(24 + i), 8.75, -11.25 + i * 1.27, 1.5, .9));
	pads.push(smd("GND", -1, -2.96, 5, 5));
	const aliases = {};
	names.forEach((n, i) => {
		if (n !== "GND" && n !== "NC") aliases[n] = String(i + 1);
	});
	for (const g of [
		"1",
		"15",
		"38",
		"39"
	]) aliases[g] = "GND";
	aliases.TX = "35";
	aliases.RX = "34";
	aliases.TXD = "35";
	aliases.RXD = "34";
	aliases.VCC = "2";
	add({
		id: "ESP32-WROOM-32",
		mount: "smd",
		edge: "top",
		description: "ESP32-WROOM-32E module (LCSC C701341). Pins by number 1-39 or by name: GND (pins 1/15/38/39 + exposed pad, all one pin named GND), 2=3V3, 3=EN, 4=SENSOR_VP, 5=SENSOR_VN, 6=IO34, 7=IO35, 8=IO32, 9=IO33, 10=IO25, 11=IO26, 12=IO27, 13=IO14, 14=IO12, 16=IO13, 23=IO15, 24=IO2, 25=IO0, 26=IO4, 27=IO16, 28=IO17, 29=IO5, 30=IO18, 31=IO19, 33=IO21, 34=RXD0, 35=TXD0, 36=IO22, 37=IO23. Pins 17-22 are internal flash, leave unconnected. Antenna end must face the board edge (handled automatically).",
		pads,
		body: {
			w: 18,
			h: 25.5,
			z: 3.1,
			kind: "module"
		},
		courtyard: {
			w: 19,
			h: 26.5
		},
		keepouts: [{
			x0: -9,
			y0: 6.75,
			x1: 9,
			y1: 12.75
		}],
		bridgedPins: ["GND"],
		aliases
	});
}
const approxIds = /* @__PURE__ */ new Set();
const approx = (...ids) => ids.forEach((i) => approxIds.add(i));
chip("R_1210", "Resistor 1210 SMD. Pins 1,2.", 1.5, 1.2, 2.7, 3.2, 2.5, .55, "chip", 1710618);
chip("C_1210", "Ceramic capacitor 1210 SMD. Pins 1,2.", 1.5, 1.2, 2.7, 3.2, 2.5, 1.5, "chip", 11569232);
chip("R_2010", "Resistor 2010 SMD (0.5-1 W). Pins 1,2.", 2.3, 1.4, 2.7, 5, 2.5, .6, "chip", 1710618);
chip("R_2512", "Resistor 2512 SMD (1-2 W, current-sense shunt). Pins 1,2.", 2.95, 1.5, 3.35, 6.35, 3.2, .7, "chip", 1710618);
approx("R_2010", "R_2512");
for (const n of [
	"0402",
	"0603",
	"1206"
]) {
	const s = sizes.find((x) => x[0] === n);
	chip(`L_${n}`, `Inductor / ferrite bead ${n}. Pins 1,2.`, s[1], s[2], s[3], s[4], s[5], .6, "chip", 3355443);
}
for (const n of ["0603", "0805"]) {
	const s = sizes.find((x) => x[0] === n);
	chip(`F_${n}`, `Fuse / PTC ${n}. Pins 1,2.`, s[1], s[2], s[3], s[4], s[5], .6, "chip", 2911788);
}
chip("F_1812", "Resettable fuse / PTC 1812. Pins 1,2.", 2.15, 1.7, 3.4, 4.5, 3.2, 1, "chip", 2911788);
chip("F_2920", "Resettable fuse / PTC 2920 (up to ~3 A hold). Pins 1,2.", 3.6, 2.4, 5.4, 7.3, 5, 1.2, "chip", 2911788);
chip("L_SMD_4x4", "Shielded power inductor 4x4mm (SRN4018, CD43). Pins 1,2.", 1.8, 1.4, 3.4, 4, 4, 1.8, "chip", 3355443);
chip("L_SMD_5x5", "Shielded power inductor 5x5mm (SRN5040, CD54). Pins 1,2.", 2.2, 1.6, 4.4, 5, 5, 2.4, "chip", 3355443);
chip("L_SMD_6x6", "Shielded power inductor 6x6mm (SRN6045, CD75). Pins 1,2.", 2.55, 1.9, 5, 6, 6, 3, "chip", 3355443);
chip("L_SMD_10x10", "Power inductor 10x10mm (SRR1210, CDRH104R). Pins 1,2.", 4.5, 2.8, 8.4, 10, 10, 4.5, "chip", 3355443);
approx("F_1812", "F_2920", "L_SMD_4x4", "L_SMD_5x5", "L_SMD_6x6", "L_SMD_10x10");
chip("LED_0402", "LED 0402 SMD. Pin 1 = K (cathode), pin 2 = A (anode). Aliases K, A.", .51, .54, .64, 1, .5, .4, "led", 16724016, {
	K: "1",
	A: "2"
});
chip("LED_1206", "LED 1206 SMD. Pin 1 = K (cathode), pin 2 = A (anode). Aliases K, A.", 1.4625, 1.125, 1.75, 3.2, 1.6, .8, "led", 16724016, {
	K: "1",
	A: "2"
});
chip("LED_PLCC2_3528", "High-brightness LED PLCC-2 3.5x2.8mm. Pin 1 = K, pin 2 = A. Aliases K, A.", 1.5, 1.5, 2.2, 3.5, 2.8, 1.9, "led", 16724016, {
	K: "1",
	A: "2"
});
approx("LED_PLCC2_3528");
add({
	id: "WS2812B_5050",
	mount: "smd",
	approx: true,
	description: "WS2812B / SK6812 addressable RGB LED 5x5mm. 1=VDD, 2=DOUT, 3=VSS(GND), 4=DIN. Aliases VDD, DOUT, VSS, GND, DIN. Add a 100nF cap per LED.",
	pads: [
		smd("1", 2.45, 1.6, 1.5, 1),
		smd("2", 2.45, -1.6, 1.5, 1),
		smd("3", -2.45, -1.6, 1.5, 1),
		smd("4", -2.45, 1.6, 1.5, 1)
	],
	body: {
		w: 5,
		h: 5,
		z: 1.6,
		kind: "ic",
		color: 15921126
	},
	courtyard: {
		w: 6.9,
		h: 5.8
	},
	aliases: {
		VDD: "1",
		DOUT: "2",
		VSS: "3",
		GND: "3",
		DIN: "4"
	}
});
for (const [d, drill, pad, z] of [[
	3,
	.9,
	1.8,
	4.5
], [
	5,
	1,
	1.9,
	8.6
]]) add({
	id: `LED_THT_${d}mm`,
	mount: "tht",
	description: `LED ${d}mm through-hole, 2.54mm pitch. Pin 1 = K (cathode, flat side, square pad), pin 2 = A (anode, long leg). Aliases K, A.`,
	pads: [tht("1", -1.27, 0, pad, pad, drill, "rect"), tht("2", 1.27, 0, pad, pad, drill)],
	body: {
		w: d,
		h: d,
		z,
		kind: "led_tht"
	},
	courtyard: {
		w: d + 3.4,
		h: d + .8
	},
	aliases: {
		K: "1",
		A: "2"
	}
});
chip("D_SOD-323", "Diode SOD-323 (1N4148WS, BAT54WS, small Zener/Schottky). Pin 1 = K, pin 2 = A. Aliases K, A.", 1.1, .8, .8, 1.7, 1.25, .95, "diode", 1118481, {
	K: "1",
	A: "2"
});
chip("D_SOD-523", "Diode SOD-523 (tiny TVS/Zener/switching). Pin 1 = K, pin 2 = A. Aliases K, A.", .7, .6, .7, 1.2, .8, .6, "diode", 1118481, {
	K: "1",
	A: "2"
});
chip("D_SOD-123F", "Diode SOD-123F flat-lead power Schottky (SS14F, PMEG). Pin 1 = K, pin 2 = A. Aliases K, A.", 1.65, .9, 1.2, 2.7, 1.6, 1, "diode", 1118481, {
	K: "1",
	A: "2"
});
chip("D_SMB", "Diode SMB/DO-214AA (SS36, SMBJ TVS, 1N4007 SMD equivalent M7 is SMA). Pin 1 = K, pin 2 = A. Aliases K, A.", 2.15, 2.5, 2.3, 4.4, 3.6, 2.3, "diode", 1118481, {
	K: "1",
	A: "2"
});
chip("D_SMC", "Diode SMC/DO-214AB (SS56, SMCJ TVS, high-current). Pin 1 = K, pin 2 = A. Aliases K, A.", 3.4, 3.3, 2.8, 6.9, 5.9, 2.4, "diode", 1118481, {
	K: "1",
	A: "2"
});
approx("D_SOD-523", "D_SMB", "D_SMC");
chip("CP_Tantalum_A", "Tantalum capacitor case A (EIA 3216-18). Pin 1 = +, pin 2 = -.", 1.5, 1.8, 1.5, 3.2, 1.6, 1.6, "diode", 14263584, {
	"+": "1",
	"-": "2"
});
chip("CP_Tantalum_B", "Tantalum capacitor case B (EIA 3528-21). Pin 1 = +, pin 2 = -.", 1.6, 1.8, 2.2, 3.5, 2.8, 1.9, "diode", 14263584, {
	"+": "1",
	"-": "2"
});
chip("CP_Tantalum_C", "Tantalum capacitor case C (EIA 6032-28). Pin 1 = +, pin 2 = -.", 2.5, 2.2, 2.4, 6, 3.2, 2.5, "diode", 14263584, {
	"+": "1",
	"-": "2"
});
chip("CP_Tantalum_D", "Tantalum capacitor case D (EIA 7343-31). Pin 1 = +, pin 2 = -.", 3.2, 2.5, 2.6, 7.3, 4.3, 2.8, "diode", 14263584, {
	"+": "1",
	"-": "2"
});
approx("CP_Tantalum_A", "CP_Tantalum_B", "CP_Tantalum_C", "CP_Tantalum_D");
chip("ANT_Chip_3216", "Chip antenna 2.4 GHz 3.2x1.6mm (2450AT). Pin 1 = feed, pin 2 = NC/GND. Keep copper and parts away from it; use a 50-ohm feed.", 1.35, 1.1, 1.8, 3.2, 1.6, 1, "chip", 12103840);
approx("ANT_Chip_3216");
function axial(id, desc, pitch, padD, drill, bl, bd, color, aliases) {
	add({
		id,
		description: desc,
		mount: "tht",
		aliases,
		pads: [tht("1", -pitch / 2, 0, padD, padD, drill, "rect"), tht("2", pitch / 2, 0, padD, padD, drill)],
		body: {
			w: bl,
			h: bd,
			z: bd,
			kind: "axial",
			color
		},
		courtyard: {
			w: pitch + padD + .6,
			h: Math.max(bd, padD) + .6
		}
	});
}
axial("R_Axial_0207_P7.62", "Axial resistor 1/4 W (DIN0207), 7.62mm pitch. Pins 1,2.", 7.62, 1.6, .8, 6.3, 2.5, 5996454);
axial("R_Axial_0207_P10.16", "Axial resistor 1/4 W (DIN0207), 10.16mm pitch. Pins 1,2.", 10.16, 1.6, .8, 6.3, 2.5, 5996454);
axial("R_Axial_0309_P12.7", "Axial resistor 1/2 W (DIN0309), 12.7mm pitch. Pins 1,2.", 12.7, 1.8, .9, 9, 3.2, 5996454);
axial("R_Axial_0411_P15.24", "Axial resistor 1 W (DIN0411), 15.24mm pitch. Pins 1,2.", 15.24, 2, 1, 9.9, 3.6, 5996454);
axial("D_DO-35", "Diode DO-35 axial (1N4148, small Zener). Pin 1 = K (band), pin 2 = A. Aliases K, A.", 7.62, 1.6, .8, 3.6, 1.8, 14262602, {
	K: "1",
	A: "2"
});
axial("D_DO-41", "Diode DO-41 axial (1N4001-1N4007, 1N5819). Pin 1 = K (band), pin 2 = A. Aliases K, A.", 10.16, 2.2, 1.1, 5.2, 2.7, 1842206, {
	K: "1",
	A: "2"
});
axial("D_DO-201", "Diode DO-201 axial (1N5400 series, 3 A). Pin 1 = K (band), pin 2 = A. Aliases K, A.", 15.24, 2.6, 1.3, 9.5, 5.2, 1842206, {
	K: "1",
	A: "2"
});
approx("R_Axial_0309_P12.7", "R_Axial_0411_P15.24", "D_DO-201");
for (const [id, name, pitch, bw, bh, bz] of [
	[
		"C_Disc_P5.0",
		"Ceramic disc capacitor",
		5,
		5,
		2.8,
		6.5
	],
	[
		"C_Rect_P5.0",
		"Film box capacitor 5mm pitch",
		5,
		7.2,
		3.5,
		8.5
	],
	[
		"C_Rect_P7.5",
		"Film box capacitor 7.5mm pitch",
		7.5,
		10.3,
		4.5,
		10
	],
	[
		"C_Rect_P10.0",
		"Film box capacitor 10mm pitch",
		10,
		13,
		5,
		11
	]
]) {
	add({
		id,
		mount: "tht",
		description: `${name}. Pins 1,2 (non-polar).`,
		pads: [tht("1", -pitch / 2, 0, 1.6, 1.6, .8, "rect"), tht("2", pitch / 2, 0, 1.6, 1.6, .8)],
		body: {
			w: bw,
			h: bh,
			z: bz,
			kind: "box",
			color: id.startsWith("C_Disc") ? 14195258 : 2777784
		},
		courtyard: {
			w: Math.max(bw, pitch + 1.6) + .6,
			h: bh + .8
		}
	});
	approx(id);
}
for (const [d, pitch, z] of [
	[
		4,
		1.5,
		7
	],
	[
		6.3,
		2.5,
		11
	],
	[
		8,
		3.5,
		11.5
	],
	[
		10,
		5,
		16
	],
	[
		12.5,
		5,
		20
	],
	[
		16,
		7.5,
		25
	]
]) {
	const drill = d >= 10 ? 1 : d >= 6.3 ? .9 : d >= 5 ? .8 : .6;
	add({
		id: `CP_Radial_D${d.toFixed(1)}`,
		mount: "tht",
		description: `Electrolytic capacitor radial ${d}mm diameter, ${pitch}mm pitch THT. Pin 1 = +, pin 2 = -.`,
		pads: [tht("1", -pitch / 2, 0, Math.min(drill + .8, pitch - .3), Math.min(drill + .8, pitch - .3), drill, "rect"), tht("2", pitch / 2, 0, Math.min(drill + .8, pitch - .3), Math.min(drill + .8, pitch - .3), drill)],
		body: {
			w: d,
			h: d,
			z,
			kind: "cap_elec"
		},
		courtyard: {
			w: d + .6,
			h: d + .6
		},
		aliases: {
			"+": "1",
			"-": "2"
		}
	});
}
for (const [id, d, dx, pw, ph, z] of [
	[
		"CP_Elec_4x5.4",
		4.3,
		1.8,
		2.6,
		1.6,
		5.4
	],
	[
		"CP_Elec_5x5.4",
		5.3,
		2.2,
		3,
		1.6,
		5.4
	],
	[
		"CP_Elec_6.3x7.7",
		6.6,
		2.7,
		3.3,
		1.6,
		7.7
	],
	[
		"CP_Elec_8x10",
		8.3,
		3.3,
		3.8,
		2,
		10
	],
	[
		"CP_Elec_10x10",
		10.3,
		4,
		4,
		2.4,
		10
	]
]) {
	add({
		id,
		mount: "smd",
		description: `SMD aluminium electrolytic capacitor ${id.slice(8)}mm. Pin 1 = +, pin 2 = -.`,
		pads: [smd("1", -dx, 0, pw, ph), smd("2", dx, 0, pw, ph)],
		body: {
			w: d,
			h: d,
			z,
			kind: "cap_smd_elec"
		},
		courtyard: {
			w: 2 * dx + pw + .5,
			h: d + .6
		},
		aliases: {
			"+": "1",
			"-": "2"
		}
	});
	approx(id);
}
add({
	id: "Pot_Trimmer_3296W",
	mount: "tht",
	approx: true,
	description: "Multi-turn trimmer potentiometer 3296W, in-line 2.54mm pins. 1 = end, 2 = wiper, 3 = end.",
	pads: [
		tht("1", -2.54, 0, 1.8, 1.8, 1, "rect"),
		tht("2", 0, 0, 1.8, 1.8, 1),
		tht("3", 2.54, 0, 1.8, 1.8, 1)
	],
	body: {
		w: 9.5,
		h: 4.8,
		z: 10,
		kind: "box",
		color: 2777784
	},
	courtyard: {
		w: 10.2,
		h: 5.6
	},
	aliases: {
		W: "2",
		A: "1",
		B: "3"
	}
});
add({
	id: "SOT-323",
	mount: "smd",
	jlcRotation: 180,
	approx: true,
	description: "SOT-323 / SC-70-3 (BAS70, BC847W, small MOSFETs). Same pin order as SOT-23: pins 1,2 left, 3 right (MOSFET 1=G 2=S 3=D, BJT 1=B 2=E 3=C).",
	pads: [
		smd("1", -.95, .65, .8, .5),
		smd("2", -.95, -.65, .8, .5),
		smd("3", .95, 0, .8, .5)
	],
	body: {
		w: 1.25,
		h: 2,
		z: .95,
		kind: "sot"
	},
	courtyard: {
		w: 3.2,
		h: 2.5
	},
	aliases: {
		G: "1",
		S: "2",
		D: "3",
		B: "1",
		E: "2",
		C: "3"
	}
});
for (const n of [5, 6]) {
	const pads = [];
	[
		.65,
		0,
		-.65
	].forEach((y, i) => pads.push(smd(String(i + 1), -.95, y, .8, .4)));
	(n === 5 ? [-.65, .65] : [
		-.65,
		0,
		.65
	]).forEach((y, i) => pads.push(smd(String(4 + i), .95, y, .8, .4)));
	add({
		id: `SC-70-${n}`,
		mount: "smd",
		jlcRotation: 180,
		approx: true,
		description: `SC-70-${n} / SOT-${n === 5 ? "353" : "363"} (small logic gates, op-amps, dual transistors). Pins 1-3 left top-to-bottom, ${n === 5 ? "4-5" : "4-6"} right bottom-to-top.`,
		pads,
		body: {
			w: 1.25,
			h: 2,
			z: .95,
			kind: "sot"
		},
		courtyard: {
			w: 3.2,
			h: 2.6
		}
	});
}
add({
	id: "SOT-89-3",
	mount: "smd",
	jlcRotation: 180,
	approx: true,
	description: "SOT-89-3 (78L05, LDOs, RF transistors). Pins 1,2,3 along the bottom; pin 2 is also the large tab. Check pinout in the datasheet (78L05: 1=OUT 2=GND 3=IN).",
	pads: [
		smd("1", -1.5, -2, .9, 1.4),
		smd("2", 0, -2, .9, 1.4),
		smd("3", 1.5, -2, .9, 1.4),
		smd("2", 0, .9, 1.9, 2.4)
	],
	body: {
		w: 4.5,
		h: 2.5,
		z: 1.5,
		kind: "sot"
	},
	courtyard: {
		w: 5.6,
		h: 6.2,
		cy: -.4
	},
	bridgedPins: ["2"]
});
add({
	id: "TO-252-3",
	mount: "smd",
	jlcRotation: 180,
	approx: true,
	description: "TO-252 / DPAK power package, tab = pin 2. MOSFET: 1=G 2=D(tab) 3=S. LM1117/LDO: 1=GND/ADJ 2=VOUT(tab) 3=VIN. Aliases G,D,S,GND,ADJ,VOUT,VIN.",
	pads: [
		smd("1", -2.285, -4, 1.6, 3),
		smd("3", 2.285, -4, 1.6, 3),
		smd("2", 0, 1.3, 6.4, 5.8)
	],
	body: {
		w: 6.5,
		h: 6.1,
		z: 2.3,
		kind: "sot"
	},
	courtyard: {
		w: 7.6,
		h: 10.4,
		cy: -.6
	},
	aliases: {
		G: "1",
		D: "2",
		S: "3",
		GND: "1",
		ADJ: "1",
		VOUT: "2",
		VIN: "3"
	},
	bridgedPins: ["2"]
});
add({
	id: "TO-263-3",
	mount: "smd",
	jlcRotation: 180,
	approx: true,
	description: "TO-263 / D2PAK power package, tab = pin 2. MOSFET: 1=G 2=D(tab) 3=S. Regulator (LM2596 style differs - check datasheet). Aliases G,D,S,GND,VOUT,VIN.",
	pads: [
		smd("1", -2.54, -6.2, 1.4, 3.2),
		smd("3", 2.54, -6.2, 1.4, 3.2),
		smd("2", 0, 1.7, 10, 8.2)
	],
	body: {
		w: 10.2,
		h: 9,
		z: 4.4,
		kind: "sot"
	},
	courtyard: {
		w: 11.2,
		h: 14.2,
		cy: -1
	},
	aliases: {
		G: "1",
		D: "2",
		S: "3",
		GND: "1",
		VOUT: "2",
		VIN: "3"
	},
	bridgedPins: ["2"]
});
add({
	id: "TO-92_Inline",
	mount: "tht",
	approx: true,
	description: "TO-92 through-hole transistor/regulator, pins 1,2,3 left-to-right facing the flat side. 2N3904: 1=E 2=B 3=C. 2N7000: 1=S 2=G 3=D. 78L05: 1=OUT 2=GND 3=IN. Check the datasheet pinout.",
	pads: [
		tht("1", -1.27, 0, 1.05, 1.5, .75, "rect"),
		tht("2", 0, 0, 1.05, 1.5, .75, "oval"),
		tht("3", 1.27, 0, 1.05, 1.5, .75, "oval")
	],
	body: {
		w: 4.8,
		h: 3.8,
		z: 4.5,
		kind: "box",
		color: 1842206
	},
	courtyard: {
		w: 5.6,
		h: 4.4
	}
});
add({
	id: "TO-247-3_Vertical",
	mount: "tht",
	approx: true,
	description: "TO-247 vertical power package (big MOSFETs/IGBTs). 1=G 2=D 3=S for most MOSFETs. Needs a heatsink.",
	pads: [
		tht("1", -5.45, 0, 2.7, 3.2, 1.5, "rect"),
		tht("2", 0, 0, 2.7, 3.2, 1.5, "oval"),
		tht("3", 5.45, 0, 2.7, 3.2, 1.5, "oval")
	],
	body: {
		w: 15.9,
		h: 5,
		z: 21,
		kind: "box",
		color: 1842206
	},
	courtyard: {
		w: 16.6,
		h: 5.8,
		cy: .5
	},
	aliases: {
		G: "1",
		D: "2",
		S: "3"
	}
});
dualRow("MSOP-8", 8, .65, 2.1, 1.5, .4, 3, 3, "MSOP-8 3x3mm 0.65mm pitch (INA219, small op-amps/ADCs). Pins 1-4 left top-to-bottom, 5-8 right bottom-to-top.");
dualRow("MSOP-10", 10, .5, 2.1, 1.45, .3, 3, 3, "MSOP-10 3x3mm 0.5mm pitch. Pins 1-5 left top-to-bottom, 6-10 right bottom-to-top.");
dualRow("MSOP-16", 16, .5, 2.1, 1.45, .3, 3, 4, "MSOP-16 3x4mm 0.5mm pitch. Pins 1-8 left, 9-16 right (counter-clockwise).");
dualRow("TSSOP-8", 8, .65, 2.8625, 1.475, .4, 4.4, 3, "TSSOP-8 (small op-amps, I2C EEPROM, RTC). Pins 1-4 left top-to-bottom, 5-8 right bottom-to-top.");
dualRow("TSSOP-14", 14, .65, 2.8625, 1.475, .4, 4.4, 5, "TSSOP-14 (74HC logic, quad op-amps). Pins 1-7 left, 8-14 right (counter-clockwise).");
dualRow("TSSOP-16", 16, .65, 2.8625, 1.475, .4, 4.4, 5, "TSSOP-16 (74HC595, PCA9685-style drivers). Pins 1-8 left, 9-16 right (counter-clockwise).");
dualRow("TSSOP-24", 24, .65, 2.8625, 1.475, .4, 4.4, 7.8, "TSSOP-24 (TLC5940, I/O expanders). Pins 1-12 left, 13-24 right (counter-clockwise).");
dualRow("TSSOP-28", 28, .65, 2.8625, 1.475, .4, 4.4, 9.7, "TSSOP-28 (STM32F0, CP2102N, FT232 alt). Pins 1-14 left, 15-28 right (counter-clockwise).");
dualRow("SSOP-20", 20, .65, 3.6, 1.75, .45, 5.3, 7.2, "SSOP-20 5.3mm (CH340-alt, PIC16, FT230X). Pins 1-10 left, 11-20 right (counter-clockwise).");
dualRow("SSOP-24", 24, .65, 3.6, 1.75, .45, 5.3, 8.2, "SSOP-24 5.3mm. Pins 1-12 left, 13-24 right (counter-clockwise).");
dualRow("SSOP-28", 28, .65, 3.6, 1.75, .45, 5.3, 10.2, "SSOP-28 5.3mm (FT232RL, PIC18). Pins 1-14 left, 15-28 right (counter-clockwise).");
dualRow("SOIC-16W", 16, 1.27, 4.65, 2, .6, 7.5, 10.3, "SOIC-16 wide 7.5mm (ADCs, gate drivers, ISO7xxx). Pins 1-8 left, 9-16 right (counter-clockwise).");
dualRow("SOIC-20W", 20, 1.27, 4.65, 2, .6, 7.5, 12.8, "SOIC-20 wide 7.5mm (74HC logic, ATtiny/ATmega-U). Pins 1-10 left, 11-20 right (counter-clockwise).");
dualRow("SOIC-24W", 24, 1.27, 4.65, 2, .6, 7.5, 15.4, "SOIC-24 wide 7.5mm. Pins 1-12 left, 13-24 right (counter-clockwise).");
dualRow("SOIC-28W", 28, 1.27, 4.65, 2, .6, 7.5, 17.9, "SOIC-28 wide 7.5mm (ATmega-SOIC, PCA drivers). Pins 1-14 left, 15-28 right (counter-clockwise).");
approx("MSOP-8", "MSOP-10", "MSOP-16", "SSOP-20", "SSOP-24", "SSOP-28", "SOIC-24W", "SOIC-28W");
function dualRowEp(id, n, pitch, dx, pw, ph, bw, bh, epw, eph, desc, kind = "qfn") {
	const half = n / 2, y0 = (half - 1) * pitch / 2;
	const pads = [];
	for (let i = 0; i < half; i++) pads.push(smd(String(i + 1), -dx, y0 - i * pitch, pw, ph));
	for (let i = 0; i < half; i++) pads.push(smd(String(half + i + 1), dx, -y0 + i * pitch, pw, ph));
	pads.push(smd(String(n + 1), 0, 0, epw, eph));
	add({
		id,
		mount: "smd",
		approx: true,
		description: `${desc} Exposed pad = pin ${n + 1} (alias EP, normally GND).`,
		pads,
		body: {
			w: bw,
			h: bh,
			z: 1,
			kind
		},
		courtyard: {
			w: 2 * dx + pw + .5,
			h: Math.max(bh, 2 * y0 + ph) + .5
		},
		aliases: { EP: String(n + 1) }
	});
}
dualRowEp("SOIC-8_EP", 8, 1.27, 2.475, 1.95, .6, 3.9, 4.9, 2.41, 3.1, "SOIC-8 with exposed pad (TPS5430-style buck, motor drivers, LM25xx). Pins 1-4 left, 5-8 right (counter-clockwise).", "ic");
dualRowEp("DFN-6_2x2_EP", 6, .65, .9, .8, .35, 2, 2, .9, 1.6, "DFN-6 2x2mm 0.65mm pitch. Pins 1-3 left top-to-bottom, 4-6 right bottom-to-top.");
dualRowEp("DFN-8_3x3_EP", 8, .65, 1.4, .85, .35, 3, 3, 1.65, 2.4, "DFN-8 3x3mm 0.65mm pitch (small regulators, ADCs). Pins 1-4 left top-to-bottom, 5-8 right bottom-to-top.");
dualRowEp("DFN-10_3x3_EP", 10, .5, 1.4, .85, .3, 3, 3, 1.65, 2.4, "DFN-10 3x3mm 0.5mm pitch. Pins 1-5 left top-to-bottom, 6-10 right bottom-to-top.");
qfp("LQFP-44", 44, .8, 5.7, 1.5, .55, 10, "LQFP/TQFP-44 10x10 0.8mm (ATmega32U4-A/AU, STM32F1/F0). Pin 1 top-left, counter-clockwise.");
qfp("LQFP-64", 64, .5, 5.7, 1.5, .3, 10, "LQFP/TQFP-64 10x10 0.5mm (STM32F103RB/F4/G4, ATmega64). Pin 1 top-left, counter-clockwise.");
qfp("LQFP-80", 80, .5, 6.7, 1.5, .3, 12, "LQFP-80 12x12 0.5mm. Pin 1 top-left, counter-clockwise.");
qfp("LQFP-100", 100, .5, 7.7, 1.5, .3, 14, "LQFP/TQFP-100 14x14 0.5mm (STM32F4/H7, LPC). Pin 1 top-left, counter-clockwise.");
qfp("LQFP-144", 144, .5, 10.7, 1.5, .3, 20, "LQFP-144 20x20 0.5mm (STM32F4/H7). Pin 1 top-left, counter-clockwise.");
approx("LQFP-80");
function qfn(id, per, pitch, body, pwid, ep, desc) {
	const n = per * 4, d = body / 2 - .0625, pl = .875, s0 = (per - 1) * pitch / 2;
	const pads = [];
	for (let i = 0; i < per; i++) pads.push(smd(String(i + 1), -d, s0 - i * pitch, pl, pwid));
	for (let i = 0; i < per; i++) pads.push(smd(String(per + i + 1), -s0 + i * pitch, -d, pwid, pl));
	for (let i = 0; i < per; i++) pads.push(smd(String(2 * per + i + 1), d, -s0 + i * pitch, pl, pwid));
	for (let i = 0; i < per; i++) pads.push(smd(String(3 * per + i + 1), s0 - i * pitch, d, pwid, pl));
	pads.push(smd(String(n + 1), 0, 0, ep, ep));
	add({
		id,
		mount: "smd",
		approx: true,
		pads,
		description: `${desc} Pin 1 top-left, counter-clockwise; exposed pad = pin ${n + 1} (alias EP, normally GND). Check the exposed-pad size against the datasheet.`,
		body: {
			w: body,
			h: body,
			z: .9,
			kind: "qfn"
		},
		courtyard: {
			w: body + 1.25,
			h: body + 1.25
		},
		aliases: { EP: String(n + 1) }
	});
}
qfn("QFN-16_3x3_P0.5", 4, .5, 3, .25, 1.7, "QFN-16 3x3mm 0.5mm (small MCUs, drivers, MCP, PCA9685-class).");
qfn("QFN-20_4x4_P0.5", 5, .5, 4, .25, 2.6, "QFN-20 4x4mm 0.5mm (CH552, STM32G0/F0, ATtiny, CC1101).");
qfn("QFN-24_4x4_P0.5", 6, .5, 4, .25, 2.6, "QFN-24 4x4mm 0.5mm (CH340-alt, nRF, CP2102N).");
qfn("QFN-28_5x5_P0.5", 7, .5, 5, .25, 3.35, "QFN-28 5x5mm 0.5mm (CP2102, FT230).");
qfn("QFN-32_5x5_P0.5", 8, .5, 5, .25, 3.45, "QFN-32 5x5mm 0.5mm (ESP32-C3, ATmega328P-MU, STM32G0/L4, ATSAMD21).");
qfn("QFN-40_5x5_P0.4", 10, .4, 5, .2, 3.6, "QFN-40 5x5mm 0.4mm (bare ESP32-C6, ESP32-S2/C2-class). A bare Wi-Fi chip also needs flash, a 40 MHz crystal and an RF matching network - consider a ready-made module instead.");
qfn("QFN-48_6x6_P0.4", 12, .4, 6, .2, 4.6, "QFN-48 6x6mm 0.4mm (nRF52832, nRF52833).");
qfn("QFN-48_7x7_P0.5", 12, .5, 7, .25, 5.6, "QFN-48 7x7mm 0.5mm (STM32 UFQFPN48, CH32).");
qfn("QFN-56_7x7_EP3.2", 14, .4, 7, .2, 3.2, "QFN-56 7x7mm 0.4mm with 3.2mm exposed pad (RP2040).");
qfn("QFN-56_7x7_EP5.3", 14, .4, 7, .2, 5.3, "QFN-56 7x7mm 0.4mm with 5.3mm exposed pad (bare ESP32-S3).");
qfn("QFN-64_9x9_P0.5", 16, .5, 9, .25, 7.15, "QFN-64 9x9mm 0.5mm (STM32 UFQFPN64, ATmega64M1).");
for (let n = 1; n <= 20; n++) {
	const pads = [];
	const y0 = (n - 1) * 2.54 / 2;
	for (let i = 0; i < n; i++) pads.push(tht(String(i + 1), 0, y0 - i * 2.54, 1.7, 1.7, 1, i === 0 ? "rect" : "oval"));
	add({
		id: `PinSocket_1x${String(n).padStart(2, "0")}`,
		mount: "tht",
		pads,
		description: `Female pin socket 1x${n}, 2.54mm pitch. Pins 1..${n}.`,
		body: {
			w: 2.54,
			h: n * 2.54,
			z: 8.5,
			kind: "socket"
		},
		courtyard: {
			w: 3,
			h: n * 2.54 + .5
		}
	});
}
for (let n = 2; n <= 20; n++) {
	const pads = [];
	const y0 = (n - 1) * 2.54 / 2;
	for (let i = 0; i < n; i++) {
		pads.push(tht(String(2 * i + 1), -1.27, y0 - i * 2.54, 1.7, 1.7, 1, i === 0 ? "rect" : "oval"));
		pads.push(tht(String(2 * i + 2), 1.27, y0 - i * 2.54, 1.7, 1.7, 1, "oval"));
	}
	add({
		id: `PinSocket_2x${String(n).padStart(2, "0")}`,
		mount: "tht",
		pads,
		description: `Female pin socket 2x${n}, 2.54mm. Odd pins left column, even right; pin 1 top-left (2x20 = Raspberry Pi GPIO).`,
		body: {
			w: 5.08,
			h: n * 2.54,
			z: 8.5,
			kind: "socket"
		},
		courtyard: {
			w: 5.6,
			h: n * 2.54 + .5
		}
	});
}
{
	const pads = [];
	for (let i = 0; i < 5; i++) {
		pads.push(tht(String(2 * i + 1), -.635, 2.54 - i * 1.27, 1, 1, .6, i === 0 ? "rect" : "oval"));
		pads.push(tht(String(2 * i + 2), .635, 2.54 - i * 1.27, 1, 1, .6, "oval"));
	}
	add({
		id: "PinHeader_2x05_P1.27mm",
		mount: "tht",
		pads,
		approx: true,
		description: "Male header 2x5, 1.27mm pitch - ARM Cortex debug/SWD connector. 1=VTref 2=SWDIO 3=GND 4=SWCLK 5=GND 6=SWO 7=KEY 8=NC 9=GND 10=nRESET.",
		body: {
			w: 2.54,
			h: 6.35,
			z: 5,
			kind: "header"
		},
		courtyard: {
			w: 3.6,
			h: 7
		}
	});
}
for (let n = 2; n <= 8; n++) {
	const x0 = (n - 1) / 2, pads = [];
	for (let i = 0; i < n; i++) pads.push(smd(String(i + 1), -x0 + i, 1.45, .6, 1.55));
	for (const s of [-1, 1]) pads.push(smd("MP", s * (x0 + 1.3), -.35, 1.2, 1.8));
	add({
		id: `JST_SH_${n}_SMD`,
		mount: "smd",
		edge: "bottom",
		approx: true,
		pads,
		bridgedPins: ["MP"],
		description: `JST SH 1.0mm side-entry SMD connector, ${n} pins (SM0${n}B-SRSS-TB, Qwiic/STEMMA QT = 4-pin: 1=GND 2=3V3 3=SDA 4=SCL). Pins 1..${n}; MP = mounting tabs (connect to GND).`,
		body: {
			w: n - 1 + 4,
			h: 4.25,
			z: 4.25,
			kind: "box",
			color: 15525586
		},
		courtyard: {
			w: n - 1 + 5.4,
			h: 5.6,
			cy: .4
		}
	});
}
for (const [pitch, drill, pad, bh, z, tag] of [[
	3.5,
	1.2,
	2.4,
	7.2,
	8.5,
	"3.5"
], [
	3.81,
	1.3,
	2.4,
	7.6,
	9,
	"3.81"
]]) for (let n = 2; n <= 6; n++) {
	const pads = [];
	const x0 = (n - 1) * pitch / 2;
	for (let i = 0; i < n; i++) pads.push(tht(String(i + 1), -x0 + i * pitch, 0, pad, pad, drill, i === 0 ? "rect" : "circle"));
	add({
		id: `TerminalBlock_${tag}_${n}`,
		mount: "tht",
		edge: "top",
		pads,
		approx: true,
		description: `Screw/spring terminal block ${tag}mm pitch, ${n} positions. Pins 1..${n}. Wire entry faces board edge.`,
		body: {
			w: n * pitch,
			h: bh,
			z,
			kind: "terminal",
			color: 3050327
		},
		courtyard: {
			w: n * pitch + .6,
			h: bh + .6,
			cy: .5
		}
	});
}
for (let n = 5; n <= 6; n++) {
	const pads = [];
	const x0 = (n - 1) * 5.08 / 2;
	for (let i = 0; i < n; i++) pads.push(tht(String(i + 1), -x0 + i * 5.08, 0, 2.6, 2.6, 1.3, i === 0 ? "rect" : "circle"));
	add({
		id: `TerminalBlock_5.08_${n}`,
		mount: "tht",
		edge: "top",
		pads,
		description: `Screw terminal block 5.08mm, ${n} positions. Pins 1..${n}. Wire entry faces board edge.`,
		body: {
			w: n * 5.08,
			h: 8,
			z: 10,
			kind: "terminal",
			color: 3050327
		},
		courtyard: {
			w: n * 5.08 + .6,
			h: 8.6,
			cy: .5
		}
	});
}
add({
	id: "USB_Micro-B_SMD",
	mount: "smd",
	edge: "bottom",
	approx: true,
	bridgedPins: ["SHIELD"],
	description: "USB Micro-B receptacle, SMD. Pins: 1=VBUS 2=D- 3=D+ 4=ID 5=GND, SHIELD (connect to GND). Aliases VBUS, D-, D+, ID, GND.",
	pads: [
		smd("1", -1.3, 2.8, .4, 1.35),
		smd("2", -.65, 2.8, .4, 1.35),
		smd("3", 0, 2.8, .4, 1.35),
		smd("4", .65, 2.8, .4, 1.35),
		smd("5", 1.3, 2.8, .4, 1.35),
		smd("SHIELD", -3.2, 2.5, 1.9, 1.9),
		smd("SHIELD", 3.2, 2.5, 1.9, 1.9),
		smd("SHIELD", -3.9, -1.3, 1.8, 1.9),
		smd("SHIELD", 3.9, -1.3, 1.8, 1.9)
	],
	body: {
		w: 7.5,
		h: 5,
		z: 2.8,
		kind: "usbc"
	},
	courtyard: {
		w: 9.6,
		h: 6.8,
		cy: .5
	},
	aliases: {
		VBUS: "1",
		"D-": "2",
		"D+": "3",
		ID: "4",
		GND: "5"
	}
});
add({
	id: "USB_A_Horizontal_THT",
	mount: "tht",
	edge: "bottom",
	approx: true,
	bridgedPins: ["SHIELD"],
	description: "USB Type-A receptacle, horizontal through-hole. 1=VBUS 2=D- 3=D+ 4=GND, SHIELD (connect to GND). Aliases VBUS, D-, D+, GND.",
	pads: [
		tht("1", -3.5, 5, 1.7, 1.7, 1, "rect"),
		tht("2", -1, 5, 1.7, 1.7, 1),
		tht("3", 1, 5, 1.7, 1.7, 1),
		tht("4", 3.5, 5, 1.7, 1.7, 1),
		tht("SHIELD", -6.57, 2, 3, 3, 2.2),
		tht("SHIELD", 6.57, 2, 3, 3, 2.2)
	],
	body: {
		w: 13.1,
		h: 14,
		z: 5.6,
		kind: "usbc"
	},
	courtyard: {
		w: 15.5,
		h: 15,
		cy: .5
	},
	aliases: {
		VBUS: "1",
		"D-": "2",
		"D+": "3",
		GND: "4"
	}
});
add({
	id: "BarrelJack_PJ-002A",
	mount: "tht",
	edge: "top",
	approx: true,
	description: "DC barrel jack 5.5x2.1mm, horizontal (PJ-002A style). 1=centre pin (usually +), 2=sleeve (GND), 3=switch contact (leave open or use for battery detect). Verify pin positions against the datasheet of your jack.",
	pads: [
		tht("1", 0, -5.5, 3.4, 2.2, 1, "oval"),
		tht("2", 0, .5, 3.4, 2.2, 1, "oval"),
		tht("3", 4.7, -2.5, 2.2, 3, 1, "oval")
	],
	body: {
		w: 9,
		h: 14,
		z: 11,
		kind: "box",
		color: 2236964
	},
	courtyard: {
		w: 10,
		h: 15,
		cy: .5
	}
});
add({
	id: "UFL_Hirose_SMT",
	mount: "smd",
	approx: true,
	description: "U.FL / IPEX MHF1 coaxial RF connector (Hirose U.FL-R-SMT-1), for an external 2.4 GHz antenna. Pin 1 = signal, pin 2 = ground (the two outer pads). Connect pin 1 to the 50-ohm RF trace and pin 2 to GND.",
	pads: [
		smd("1", -1.05, 0, 1.05, 1),
		smd("2", 0, -1.475, 2.2, 1.05),
		smd("2", 0, 1.475, 2.2, 1.05)
	],
	body: {
		w: 3,
		h: 3,
		z: 1.25,
		kind: "box",
		color: 12632256
	},
	courtyard: {
		w: 3.6,
		h: 4.6
	},
	bridgedPins: ["2"],
	aliases: {
		SIG: "1",
		GND: "2"
	}
});
for (let n = 2; n <= 8; n++) {
	const pads = [];
	const y0 = (n - 1) * 2.54 / 2;
	for (let i = 0; i < n; i++) pads.push(tht(String(i + 1), -3.81, y0 - i * 2.54, 1.6, 1.6, .8, i === 0 ? "rect" : "oval"));
	for (let i = 0; i < n; i++) pads.push(tht(String(n + i + 1), 3.81, -y0 + i * 2.54, 1.6, 1.6, .8, "oval"));
	add({
		id: `SW_DIP_x${String(n).padStart(2, "0")}`,
		mount: "tht",
		pads,
		approx: true,
		description: `DIP switch, ${n} positions. Switch k connects pin k (left) to pin ${2 * n + 1}-k (right).`,
		body: {
			w: 7.6,
			h: n * 2.54 + .3,
			z: 5.5,
			kind: "box",
			color: 12597547
		},
		courtyard: {
			w: 9.6,
			h: n * 2.54 + .8
		}
	});
}
add({
	id: "SW_Encoder_EC11",
	mount: "tht",
	approx: true,
	description: "Rotary encoder EC11 with push switch. Pins: 1=A, 2=C (common), 3=B, 4,5 = push switch. Aliases A, C, B, S1, S2.",
	pads: [
		tht("1", -2.5, 7.5, 2, 2, 1),
		tht("2", 0, 7.5, 2, 2, 1, "rect"),
		tht("3", 2.5, 7.5, 2, 2, 1),
		tht("4", -2.5, -7, 2, 2, 1),
		tht("5", 2.5, -7, 2, 2, 1)
	],
	body: {
		w: 12,
		h: 12,
		z: 6.5,
		kind: "box",
		color: 10132126
	},
	courtyard: {
		w: 13,
		h: 17.5
	},
	aliases: {
		A: "1",
		C: "2",
		B: "3",
		S1: "4",
		S2: "5"
	}
});
add({
	id: "Buzzer_THT_12mm",
	mount: "tht",
	approx: true,
	description: "Magnetic/active buzzer 12mm through-hole, 7.6mm pitch. Pin 1 = +, pin 2 = -. Drive through a MOSFET/transistor.",
	pads: [tht("1", -3.8, 0, 2, 2, 1, "rect"), tht("2", 3.8, 0, 2, 2, 1)],
	body: {
		w: 12,
		h: 12,
		z: 9.5,
		kind: "cylinder",
		color: 1381653
	},
	courtyard: {
		w: 12.6,
		h: 12.6
	},
	aliases: {
		"+": "1",
		"-": "2"
	}
});
function crystal4(id, desc, dx, dy, pw, ph, bw, bh, aliases) {
	add({
		id,
		mount: "smd",
		approx: true,
		description: desc,
		aliases,
		pads: [
			smd("1", -dx, -dy, pw, ph),
			smd("2", dx, -dy, pw, ph),
			smd("3", dx, dy, pw, ph),
			smd("4", -dx, dy, pw, ph)
		],
		body: {
			w: bw,
			h: bh,
			z: .8,
			kind: "crystal_smd"
		},
		courtyard: {
			w: 2 * dx + pw + .5,
			h: 2 * dy + ph + .5
		}
	});
}
crystal4("Crystal_SMD_2016_4P", "SMD crystal 2.0x1.6mm 4-pad. Pins 1 and 3 are the crystal; 2 and 4 are case GND.", .8, .6, .9, .8, 2, 1.6);
crystal4("Crystal_SMD_2520_4P", "SMD crystal 2.5x2.0mm 4-pad. Pins 1 and 3 are the crystal; 2 and 4 are case GND.", .95, .725, 1, .95, 2.5, 2);
crystal4("Osc_SMD_3225_4P", "SMD oscillator 3.2x2.5mm. 1=EN (or NC), 2=GND, 3=OUT, 4=VDD. Aliases EN, GND, OUT, VDD. Add a 100nF cap on VDD.", 1.1, .8, 1.4, 1.15, 3.2, 2.5, {
	EN: "1",
	GND: "2",
	OUT: "3",
	VDD: "4"
});
crystal4("Osc_SMD_5032_4P", "SMD oscillator 5.0x3.2mm. 1=EN (or NC), 2=GND, 3=OUT, 4=VDD. Aliases EN, GND, OUT, VDD. Add a 100nF cap on VDD.", 2.2, 1.15, 1.6, 1.4, 5, 3.2, {
	EN: "1",
	GND: "2",
	OUT: "3",
	VDD: "4"
});
add({
	id: "Crystal_SMD_5032_2P",
	mount: "smd",
	approx: true,
	description: "SMD crystal 5.0x3.2mm 2-pad. Pins 1,2 (non-polar).",
	pads: [smd("1", -2.05, 0, 1.9, 2.4), smd("2", 2.05, 0, 1.9, 2.4)],
	body: {
		w: 5,
		h: 3.2,
		z: 1.2,
		kind: "crystal_smd"
	},
	courtyard: {
		w: 6.4,
		h: 3.8
	}
});
add({
	id: "Crystal_SMD_3215_2P",
	mount: "smd",
	approx: true,
	description: "SMD 32.768 kHz watch crystal 3.2x1.5mm. Pins 1,2 (non-polar).",
	pads: [smd("1", -1.25, 0, 1, 1.8), smd("2", 1.25, 0, 1, 1.8)],
	body: {
		w: 3.2,
		h: 1.5,
		z: .9,
		kind: "crystal_smd"
	},
	courtyard: {
		w: 3.9,
		h: 2.4
	}
});
{
	const names = [
		"RST",
		"ADC",
		"EN",
		"IO16",
		"IO14",
		"IO12",
		"IO13",
		"VCC",
		"CS0",
		"MISO",
		"IO9",
		"IO10",
		"MOSI",
		"SCLK",
		"GND",
		"IO15",
		"IO2",
		"IO0",
		"IO4",
		"IO5",
		"RXD",
		"TXD"
	];
	const pid = (i) => names[i] === "GND" ? "GND" : String(i + 1);
	const pads = [];
	for (let i = 0; i < 8; i++) pads.push(smd(pid(i), -7.9, 4.5 - i * 2, 1.5, 1));
	for (let i = 0; i < 6; i++) pads.push(smd(pid(8 + i), -5 + i * 2, -11.4, 1, 1.5));
	for (let i = 0; i < 8; i++) pads.push(smd(pid(14 + i), 7.9, -9.5 + i * 2, 1.5, 1));
	const aliases = {
		"3V3": "8",
		TX: "22",
		RX: "21"
	};
	names.forEach((nm, i) => {
		if (nm !== "GND") aliases[nm] = String(i + 1);
	});
	add({
		id: "ESP-12F",
		mount: "smd",
		edge: "top",
		approx: true,
		pads,
		bridgedPins: ["GND"],
		aliases,
		description: "ESP-12F / ESP-12E ESP8266 Wi-Fi module 16x24mm. Pins: 1=RST 2=ADC 3=EN 4=IO16 5=IO14 6=IO12 7=IO13 8=VCC(3V3) 9=CS0 10=MISO 11=IO9 12=IO10 13=MOSI 14=SCLK 15=GND 16=IO15 17=IO2 18=IO0 19=IO4 20=IO5 21=RXD 22=TXD. EN and IO15 need pull-up/down (EN high, IO15 low, IO0 high to run).",
		body: {
			w: 16,
			h: 24,
			z: 3,
			kind: "module"
		},
		courtyard: {
			w: 17,
			h: 25
		},
		keepouts: [{
			x0: -8.5,
			y0: 6.5,
			x1: 8.5,
			y1: 12.5
		}]
	});
}
{
	const names = [
		"GND",
		"3V3",
		"EN",
		"IO4",
		"IO5",
		"IO6",
		"IO7",
		"IO15",
		"IO16",
		"IO17",
		"IO18",
		"IO8",
		"IO19",
		"IO20",
		"IO3",
		"IO46",
		"IO9",
		"IO10",
		"IO11",
		"IO12",
		"IO13",
		"IO14",
		"IO21",
		"IO47",
		"IO48",
		"IO45",
		"IO0",
		"IO35",
		"IO36",
		"IO37",
		"IO38",
		"IO39",
		"IO40",
		"IO41",
		"IO42",
		"RXD0",
		"TXD0",
		"IO2",
		"IO1",
		"GND"
	];
	const pid = (i) => names[i] === "GND" ? "GND" : String(i + 1);
	const pads = [];
	for (let i = 0; i < 14; i++) pads.push(smd(pid(i), -8.75, 5.26 - i * 1.27, 1.5, .9));
	for (let i = 0; i < 12; i++) pads.push(smd(pid(14 + i), -6.985 + i * 1.27, -12.5, .9, 1.5));
	for (let i = 0; i < 14; i++) pads.push(smd(pid(26 + i), 8.75, -11.25 + i * 1.27, 1.5, .9));
	pads.push(smd("GND", 0, -3, 3.9, 3.9));
	const aliases = {
		TX: "37",
		RX: "36",
		TXD: "37",
		RXD: "36",
		VCC: "2",
		"USB_D-": "13",
		"USB_D+": "14"
	};
	names.forEach((nm, i) => {
		if (nm !== "GND") aliases[nm] = String(i + 1);
	});
	add({
		id: "ESP32-S3-WROOM-1",
		mount: "smd",
		edge: "top",
		approx: true,
		pads,
		bridgedPins: ["GND"],
		aliases,
		description: "ESP32-S3-WROOM-1 module 18x25.5mm (Wi-Fi + BLE, native USB on IO19=D- IO20=D+). Pins by number 1-40 or by name: 2=3V3 3=EN 4=IO4 5=IO5 6=IO6 7=IO7 8=IO15 9=IO16 10=IO17 11=IO18 12=IO8 13=IO19 14=IO20 15=IO3 16=IO46 17=IO9 18=IO10 19=IO11 20=IO12 21=IO13 22=IO14 23=IO21 24=IO47 25=IO48 26=IO45 27=IO0 28..34=IO35..IO41(IO35-37 not usable on N8R8 variants) 35=IO42 36=RXD0 37=TXD0 38=IO2 39=IO1. All GND pads (1, 40, exposed pad) are one pin named GND. Antenna end faces the board edge (automatic).",
		body: {
			w: 18,
			h: 25.5,
			z: 3.1,
			kind: "module"
		},
		courtyard: {
			w: 19,
			h: 26.5
		},
		keepouts: [{
			x0: -9,
			y0: 6.75,
			x1: 9,
			y1: 12.75
		}]
	});
}
{
	const names = [
		"GP0",
		"GP1",
		"GND",
		"GP2",
		"GP3",
		"GP4",
		"GP5",
		"GND",
		"GP6",
		"GP7",
		"GP8",
		"GP9",
		"GND",
		"GP10",
		"GP11",
		"GP12",
		"GP13",
		"GND",
		"GP14",
		"GP15",
		"GP16",
		"GP17",
		"GND",
		"GP18",
		"GP19",
		"GP20",
		"GP21",
		"GND",
		"GP22",
		"RUN",
		"GP26",
		"GP27",
		"AGND",
		"GP28",
		"ADC_VREF",
		"3V3",
		"3V3_EN",
		"GND",
		"VSYS",
		"VBUS"
	];
	const pid = (i) => names[i] === "GND" ? "GND" : String(i + 1);
	const pads = [];
	for (let i = 0; i < 20; i++) pads.push(tht(pid(i), -8.89, 24.13 - i * 2.54, 1.7, 1.7, 1.02, i === 0 ? "rect" : "circle"));
	for (let i = 0; i < 20; i++) pads.push(tht(pid(20 + i), 8.89, -24.13 + i * 2.54, 1.7, 1.7, 1.02, "circle"));
	const aliases = {};
	names.forEach((nm, i) => {
		if (nm !== "GND") aliases[nm] = String(i + 1);
	});
	add({
		id: "RPi_Pico",
		mount: "tht",
		approx: true,
		pads,
		bridgedPins: ["GND"],
		aliases,
		description: "Raspberry Pi Pico / Pico W / RP2040-Zero-style 2x20 module, 21x51mm, through-hole. Pins 1-20 left top-to-bottom, 21-40 right bottom-to-top: GP0..GP22, GP26..GP28 by name, 30=RUN, 33=AGND, 35=ADC_VREF, 36=3V3(OUT), 37=3V3_EN, 39=VSYS, 40=VBUS. Every GND pin is one pin named GND. USB end is at the top.",
		body: {
			w: 21,
			h: 51,
			z: 1,
			kind: "box",
			color: 2062906
		},
		courtyard: {
			w: 22,
			h: 52
		}
	});
}
for (const d of [
	1,
	1.5,
	2
]) add({
	id: `TestPoint_Pad_D${d.toFixed(1)}mm`,
	mount: "smd",
	description: `Test point, round SMD pad ${d}mm. Pin 1.`,
	pads: [smd("1", 0, 0, d, d, "circle")],
	body: {
		w: d,
		h: d,
		z: .05,
		kind: "box",
		color: 13938487
	},
	courtyard: {
		w: d + .8,
		h: d + .8
	}
});
add({
	id: "TestPoint_THT_D2.0mm",
	mount: "tht",
	description: "Test point, round through-hole pad 2mm (fits a scope hook / probe). Pin 1.",
	pads: [tht("1", 0, 0, 2, 2, 1)],
	body: {
		w: 2,
		h: 2,
		z: .1,
		kind: "box",
		color: 13938487
	},
	courtyard: {
		w: 3,
		h: 3
	}
});
for (const [id, d, name] of [
	[
		"MountingHole_2.2mm_M2",
		2.2,
		"M2"
	],
	[
		"MountingHole_2.7mm_M2.5",
		2.7,
		"M2.5"
	],
	[
		"MountingHole_4.3mm_M4",
		4.3,
		"M4"
	],
	[
		"MountingHole_5.3mm_M5",
		5.3,
		"M5"
	]
]) add({
	id,
	mount: "tht",
	description: `${name} mounting hole (non-plated, ${d}mm). No pins.`,
	pads: [{
		pin: "H",
		x: 0,
		y: 0,
		w: d,
		h: d,
		shape: "circle",
		type: "npth",
		drill: d
	}],
	body: {
		w: d,
		h: d,
		z: 0,
		kind: "hole"
	},
	courtyard: {
		w: d * 2 + .4,
		h: d * 2 + .4
	}
});
add({
	id: "MountingHole_3.2mm_M3_Plated",
	mount: "tht",
	description: "M3 mounting hole with a 6mm plated ring (pin 1). Connect pin 1 to GND for a grounded screw post.",
	pads: [tht("1", 0, 0, 6, 6, 3.2)],
	body: {
		w: 3.2,
		h: 3.2,
		z: 0,
		kind: "hole"
	},
	courtyard: {
		w: 7,
		h: 7
	}
});
for (const f of KICAD_FOOTPRINTS) add(f);
for (const f of fps) if (approxIds.has(f.id)) f.approx = true;
const FOOTPRINTS = Object.fromEntries(fps.map((f) => [f.id, f]));
const FOOTPRINT_IDS = fps.map((f) => f.id);
const SYNONYMS = {
	"sot-23-3": "SOT-23",
	"sot23": "SOT-23",
	"sot-23": "SOT-23",
	"tsot-23-5": "SOT-23-5",
	"tsot-23-6": "SOT-23-6",
	"sot-25": "SOT-23-5",
	"sot-26": "SOT-23-6",
	"sot-223-3": "SOT-223",
	"sc-70": "SOT-323",
	"sc-70-3": "SOT-323",
	"sot-353": "SC-70-5",
	"sot-363": "SC-70-6",
	"dpak": "TO-252-3",
	"to-252": "TO-252-3",
	"d2pak": "TO-263-3",
	"to-263": "TO-263-3",
	"sot-89": "SOT-89-3",
	"to-92": "TO-92_Inline",
	"to-220": "TO-220-3_Vertical",
	"to-247": "TO-247-3_Vertical",
	"sop-8": "SOIC-8",
	"so-8": "SOIC-8",
	"soic-8_ep": "SOIC-8_EP",
	"msop8": "MSOP-8",
	"tqfp-32": "LQFP-32",
	"tqfp-44": "LQFP-44",
	"tqfp-48": "LQFP-48",
	"tqfp-64": "LQFP-64",
	"tqfp-100": "LQFP-100",
	"qfn-16": "QFN-16_3x3_P0.5",
	"qfn-20": "QFN-20_4x4_P0.5",
	"qfn-24": "QFN-24_4x4_P0.5",
	"qfn-28": "QFN-28_5x5_P0.5",
	"qfn-32": "QFN-32_5x5_P0.5",
	"qfn-40": "QFN-40_5x5_P0.4",
	"qfn-64": "QFN-64_9x9_P0.5",
	"esp32-wroom-32e": "ESP32-WROOM-32",
	"esp32-s3-wroom-1": "ESP32-S3-WROOM-1",
	"esp8266-esp-12f": "ESP-12F",
	"esp-12e": "ESP-12F",
	"esp-12": "ESP-12F",
	"pico": "RPi_Pico",
	"rpi-pico": "RPi_Pico",
	"ws2812b": "WS2812B_5050",
	"sk6812": "WS2812B_5050",
	"u.fl": "UFL_Hirose_SMT",
	"ufl": "UFL_Hirose_SMT",
	"usb_micro-b": "USB_Micro-B_SMD",
	"usb-micro-b": "USB_Micro-B_SMD",
	"usb_c": "USB_C_16P",
	"usb-c": "USB_C_16P",
	"barreljack": "BarrelJack_PJ-002A",
	"dc-jack": "BarrelJack_PJ-002A"
};
function getFootprint(id) {
	if (FOOTPRINTS[id]) return FOOTPRINTS[id];
	if (custom.has(id)) return custom.get(id);
	const norm = id.replace(/\s+/g, "").toLowerCase();
	const f = fps.find((x) => x.id.toLowerCase() === norm);
	if (f) return f;
	for (const [cid, cf] of custom) if (cid.toLowerCase() === norm) return cf;
	const syn = SYNONYMS[norm];
	if (syn && FOOTPRINTS[syn]) return FOOTPRINTS[syn];
	const m = norm.match(/pinheader_?([12])x0?(\d+)/);
	if (m) return FOOTPRINTS[`PinHeader_${m[1]}x${m[2].padStart(2, "0")}`];
	const sock = norm.match(/pinsocket_?([12])x0?(\d+)/);
	if (sock) return FOOTPRINTS[`PinSocket_${sock[1]}x${sock[2].padStart(2, "0")}`];
	const chipM = norm.match(/^([rcl]|led)_?(0402|0603|0805|1206)$/);
	if (chipM) return FOOTPRINTS[`${chipM[1].toUpperCase()}_${chipM[2]}`];
}
/** Resolve a pin reference against a footprint: exact id, alias, or case-insensitive. */
function resolvePin(fp, pin) {
	const ids = new Set(fp.pads.filter((p) => p.type !== "npth").map((p) => p.pin));
	if (ids.has(pin)) return pin;
	if (fp.aliases?.[pin]) return fp.aliases[pin];
	const up = pin.toUpperCase();
	for (const id of ids) if (id.toUpperCase() === up) return id;
	if (fp.aliases) {
		for (const [k, v] of Object.entries(fp.aliases)) if (k.toUpperCase() === up) return v;
	}
	const g = up.replace(/^GPIO/, "IO").replace(/^IO0+(\d)/, "IO$1");
	if (fp.aliases?.[g]) return fp.aliases[g];
}
const custom = /* @__PURE__ */ new Map();
const num = (v, d = 0) => typeof v === "number" && Number.isFinite(v) ? v : d;
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
/** Replace the custom footprint registry with those of a design. Returns human-readable problems. */
function registerCustomFootprints(specs) {
	custom.clear();
	const warnings = [];
	for (const s of Array.isArray(specs) ? specs : []) {
		if (!s || typeof s.id !== "string" || !Array.isArray(s.pads)) continue;
		const id = s.id.trim().replace(/[^A-Za-z0-9_.+\-]/g, "_").slice(0, 60);
		if (!id) continue;
		if (FOOTPRINTS[id]) {
			warnings.push(`Custom footprint "${id}" has the same name as a library footprint - the library one is used.`);
			continue;
		}
		const pads = [];
		for (const q of s.pads.slice(0, 800)) {
			if (!q) continue;
			const pin = String(q.pin ?? "").trim() || "MP";
			const type = q.type === "tht" || q.type === "npth" ? q.type : "smd";
			const shape = q.shape === "circle" || q.shape === "oval" ? q.shape : "rect";
			const w = clamp(num(q.w, 1), .05, 80), h = clamp(num(q.h, 1), .05, 80);
			const pad = {
				pin,
				x: clamp(num(q.x), -200, 200),
				y: clamp(num(q.y), -200, 200),
				w,
				h,
				shape: type === "smd" ? shape : shape === "rect" ? "rect" : shape,
				type
			};
			const drill = num(q.drill), sw = num(q.slotW), sh = num(q.slotH);
			if (type !== "smd") {
				if (sw > 0 && sh > 0 && Math.abs(sw - sh) > .001) pad.slot = {
					w: clamp(sw, .2, 80),
					h: clamp(sh, .2, 80)
				};
				else pad.drill = clamp(drill > 0 ? drill : type === "npth" ? Math.min(w, h) : Math.min(w, h) * .6, .2, 40);
			}
			pads.push(pad);
		}
		if (!pads.length) {
			warnings.push(`Custom footprint "${id}" has no pads and was ignored.`);
			continue;
		}
		const real = pads.filter((p) => p.type !== "npth");
		const aliases = {};
		for (const q of s.pads) {
			const nm = String(q?.name ?? "").trim(), pin = String(q?.pin ?? "").trim() || "MP";
			if (nm && nm !== pin && !(nm in aliases)) aliases[nm] = pin;
		}
		const counts = /* @__PURE__ */ new Map();
		for (const p of real) counts.set(p.pin, (counts.get(p.pin) ?? 0) + 1);
		const bridged = new Set([...counts].filter(([, n]) => n > 1).map(([k]) => k));
		for (const b of Array.isArray(s.bridgedPins) ? s.bridgedPins : []) if (counts.has(String(b))) bridged.add(String(b));
		let overlap = "";
		for (let i = 0; i < real.length && !overlap; i++) for (let j = i + 1; j < real.length; j++) {
			const a = real[i], b = real[j];
			if (a.pin !== b.pin && Math.abs(a.x - b.x) < (a.w + b.w) / 2 - 1e-6 && Math.abs(a.y - b.y) < (a.h + b.h) / 2 - 1e-6) {
				overlap = `${a.pin}/${b.pin}`;
				break;
			}
		}
		if (overlap) warnings.push(`Custom footprint "${id}": pads ${overlap} overlap - check the land pattern.`);
		let hx = 0, hy = 0;
		for (const p of pads) {
			hx = Math.max(hx, Math.abs(p.x) + p.w / 2);
			hy = Math.max(hy, Math.abs(p.y) + p.h / 2);
		}
		const bw = clamp(num(s.bodyW) || hx * 2, .2, 200), bh = clamp(num(s.bodyH) || hy * 2, .2, 200);
		const kind = [
			"box",
			"ic",
			"qfn",
			"cylinder",
			"module"
		].includes(s.bodyKind) ? s.bodyKind : "box";
		const colorM = /^#?([0-9a-f]{6})$/i.exec(String(s.bodyColor ?? "").trim());
		const def = {
			id,
			mount: s.mount === "tht" || pads.some((p) => p.type === "tht") ? "tht" : "smd",
			approx: true,
			pads,
			description: `AI-created footprint${s.description ? `: ${s.description}` : ""}`,
			body: {
				w: bw,
				h: bh,
				z: clamp(num(s.bodyZ, 2), 0, 60),
				kind,
				...colorM ? { color: parseInt(colorM[1], 16) } : {}
			},
			courtyard: {
				w: Math.max(num(s.courtyardW), hx * 2 + .5, bw + .3),
				h: Math.max(num(s.courtyardH), hy * 2 + .5, bh + .3)
			},
			pinCount: new Set(real.map((p) => p.pin)).size
		};
		if (s.edge === "top" || s.edge === "bottom") def.edge = s.edge;
		if (Object.keys(aliases).length) def.aliases = aliases;
		if (bridged.size) def.bridgedPins = [...bridged];
		custom.set(id, def);
	}
	return warnings;
}
const CATALOG_GROUPS = [
	[/^PinHeader_1x\d\d$/, "- PinHeader_1x01 .. PinHeader_1x20: male header 1 row, 2.54mm, pins 1..N."],
	[/^PinHeader_2x\d\d$/, "- PinHeader_2x02 .. PinHeader_2x20: male header 2 rows, 2.54mm, odd pins left/even right, pin 1 top-left. 2x03 = AVR ISP (1=MISO 2=VCC 3=SCK 4=MOSI 5=RESET 6=GND)."],
	[/^PinSocket_1x\d\d$/, "- PinSocket_1x01 .. PinSocket_1x20: female socket 1 row, 2.54mm, pins 1..N (for modules/shields)."],
	[/^PinSocket_2x\d\d$/, "- PinSocket_2x02 .. PinSocket_2x20: female socket 2 rows, 2.54mm, odd pins left/even right. 2x20 = Raspberry Pi GPIO."],
	[/^JST_PH_\d$/, "- JST_PH_2 .. JST_PH_6: JST PH 2.0mm vertical connector, N pins. LiPo batteries: pin 1 = +, pin 2 = -."],
	[/^JST_XH_\d$/, "- JST_XH_2 .. JST_XH_4: JST XH 2.5mm vertical connector, N pins."],
	[/^JST_SH_\d_SMD$/, "- JST_SH_2_SMD .. JST_SH_8_SMD: JST SH 1.0mm side-entry SMD connector (4-pin = Qwiic/STEMMA QT: 1=GND 2=3V3 3=SDA 4=SCL), MP = mounting tabs (GND). [nominal geometry]"],
	[/^TerminalBlock_/, "- TerminalBlock_5.08_2 .. _6, TerminalBlock_3.5_2 .. _6, TerminalBlock_3.81_2 .. _6: screw terminal blocks, pins 1..N, wire entry faces the board edge."],
	[/^SW_DIP_x\d\d$/, "- SW_DIP_x02 .. SW_DIP_x08: DIP switch with N positions; switch k connects pin k (left) to pin 2N+1-k (right). [nominal geometry]"]
];
/** Compact catalog text for the AI system prompt. */
function footprintCatalog() {
	const lines = [];
	const done = /* @__PURE__ */ new Set();
	for (const f of fps) {
		const g = CATALOG_GROUPS.find(([re]) => re.test(f.id));
		if (g) {
			if (g[1] && !done.has(g[1])) {
				lines.push(g[1]);
				done.add(g[1]);
			}
			continue;
		}
		lines.push(`- ${f.id}: ${f.description}${f.approx ? " [nominal geometry]" : ""}`);
	}
	return lines.join("\n");
}
// src/ai.ts
const DESIGN_SCHEMA = {
	type: "object",
	additionalProperties: false,
	required: [
		"name",
		"description",
		"board",
		"components",
		"nets",
		"notes",
		"labels",
		"style",
		"customFootprints"
	],
	properties: {
		name: {
			type: "string",
			description: "Short board name (max ~30 chars), printed on silkscreen."
		},
		description: { type: "string" },
		board: {
			type: "object",
			additionalProperties: false,
			required: [
				"width",
				"height",
				"cornerRadius",
				"layers"
			],
			properties: {
				width: {
					type: "number",
					description: "Board width in mm, or 0 to auto-size."
				},
				height: {
					type: "number",
					description: "Board height in mm, or 0 to auto-size."
				},
				cornerRadius: {
					type: "number",
					description: "Corner radius in mm (typ. 1)."
				},
				layers: {
					type: "integer",
					enum: [
						0,
						2,
						4,
						6,
						8,
						10
					],
					description: "Copper layer count. 2 for simple boards; 4 for MCU/USB/Wi-Fi boards with many nets (inner ground + power planes); 6-10 only for very dense or high-speed designs. 0 lets the router add layers automatically."
				}
			}
		},
		components: {
			type: "array",
			items: {
				type: "object",
				additionalProperties: false,
				required: [
					"ref",
					"footprint",
					"value",
					"description",
					"manufacturer",
					"mpn",
					"lcsc"
				],
				properties: {
					ref: {
						type: "string",
						description: "Reference designator: R1, C3, U1, D2, J1, SW1, Q1, Y1, L1, F1, H1..."
					},
					footprint: {
						type: "string",
						description: "Exact id of a library footprint from the catalog, or the id of a footprint you define in customFootprints."
					},
					value: {
						type: "string",
						description: "e.g. 10k, 100nF, AMS1117-3.3, red"
					},
					description: { type: "string" },
					manufacturer: {
						type: "string",
						description: "Empty string if generic."
					},
					mpn: {
						type: "string",
						description: "Manufacturer part number, empty if generic passive."
					},
					lcsc: {
						type: "string",
						description: "LCSC/JLCPCB part number like C25804 if you are confident, else empty."
					}
				}
			}
		},
		nets: {
			type: "array",
			items: {
				type: "object",
				additionalProperties: false,
				required: ["name", "pins"],
				properties: {
					name: {
						type: "string",
						description: "Net name: GND, VBUS, 3V3, VCC, SDA, LED1..."
					},
					pins: {
						type: "array",
						items: {
							type: "string",
							description: "REF.PIN, e.g. R1.1, U1.8, J1.VBUS, D1.A"
						}
					}
				}
			}
		},
		notes: {
			type: "array",
			items: { type: "string" },
			description: "Design notes / assumptions for the user."
		},
		labels: {
			type: "array",
			description: "Silkscreen + schematic labels. Label connector/header pins with their function (3V3, GND, TX, RX, SDA...), buttons (RST, BOOT), status LEDs (PWR, STAT), and key ICs.",
			items: {
				type: "object",
				additionalProperties: false,
				required: [
					"ref",
					"text",
					"pin"
				],
				properties: {
					ref: { type: "string" },
					text: {
						type: "string",
						description: "Max 10 characters, upper case."
					},
					pin: {
						type: "string",
						description: "Pin of ref the label belongs to, or empty string for a label next to the whole part."
					}
				}
			}
		},
		customFootprints: {
			type: "array",
			description: "Footprints you create when the library has no match (SD sockets, odd connectors, modules, BGAs, relays...). Return the full list every time, including ones from earlier versions. Use [] when the library is enough.",
			items: {
				type: "object",
				additionalProperties: false,
				required: [
					"id",
					"description",
					"mount",
					"edge",
					"bodyKind",
					"bodyW",
					"bodyH",
					"bodyZ",
					"bodyColor",
					"courtyardW",
					"courtyardH",
					"pads",
					"bridgedPins"
				],
				properties: {
					id: {
						type: "string",
						description: "Unique id, e.g. Conn_FPC_0.5mm_24P or BGA-100_10x10_P0.8. Never reuse a library id."
					},
					description: {
						type: "string",
						description: "What the part is, its manufacturer part number and the pin functions."
					},
					mount: {
						type: "string",
						enum: ["smd", "tht"]
					},
					edge: {
						type: "string",
						enum: [
							"",
							"top",
							"bottom"
						],
						description: "For connectors that must sit on the board edge: the side of the footprint (top = +y, bottom = -y) that faces OUTWARD. Empty otherwise."
					},
					bodyKind: {
						type: "string",
						enum: [
							"box",
							"ic",
							"qfn",
							"cylinder",
							"module"
						],
						description: "3D look: box = generic block, ic = gull-wing leads, qfn = leadless chip, cylinder = round, module = shielded RF module."
					},
					bodyW: {
						type: "number",
						description: "Body width (x) in mm."
					},
					bodyH: {
						type: "number",
						description: "Body height (y) in mm."
					},
					bodyZ: {
						type: "number",
						description: "Body thickness above the board in mm."
					},
					bodyColor: {
						type: "string",
						description: "#rrggbb or empty."
					},
					courtyardW: { type: "number" },
					courtyardH: { type: "number" },
					pads: {
						type: "array",
						items: {
							type: "object",
							additionalProperties: false,
							required: [
								"pin",
								"name",
								"x",
								"y",
								"w",
								"h",
								"shape",
								"type",
								"drill",
								"slotW",
								"slotH"
							],
							properties: {
								pin: {
									type: "string",
									description: "Pad number/name used in nets (1, 2, A1, GND...). Pads sharing a pin id are one electrical pin."
								},
								name: {
									type: "string",
									description: "Pin FUNCTION shown on the schematic and usable in nets (VDD, SDA, TX+...). Empty if none."
								},
								x: {
									type: "number",
									description: "Pad centre x in mm from the footprint origin (body centre); +x = right."
								},
								y: {
									type: "number",
									description: "Pad centre y in mm; +y = up/top (pin 1 of ICs is top-left)."
								},
								w: {
									type: "number",
									description: "Pad size along x in mm."
								},
								h: {
									type: "number",
									description: "Pad size along y in mm."
								},
								shape: {
									type: "string",
									enum: [
										"rect",
										"circle",
										"oval"
									]
								},
								type: {
									type: "string",
									enum: [
										"smd",
										"tht",
										"npth"
									]
								},
								drill: {
									type: "number",
									description: "Round hole diameter for tht/npth pads, else 0."
								},
								slotW: {
									type: "number",
									description: "Slot width for slotted holes, else 0."
								},
								slotH: {
									type: "number",
									description: "Slot height for slotted holes, else 0."
								}
							}
						}
					},
					bridgedPins: {
						type: "array",
						items: { type: "string" },
						description: "Pin ids whose several pads are connected inside the part (shield, thermal pad). Usually []."
					}
				}
			}
		},
		style: {
			type: "object",
			additionalProperties: false,
			required: [
				"maskColor",
				"silkColor",
				"finish"
			],
			description: "Board appearance. Use empty strings unless the user asked for a colour/finish.",
			properties: {
				maskColor: {
					type: "string",
					description: "Solder mask colour as #rrggbb, or empty string."
				},
				silkColor: {
					type: "string",
					description: "Silkscreen colour as #rrggbb, or empty string."
				},
				finish: {
					type: "string",
					enum: [
						"HASL",
						"ENIG",
						""
					]
				}
			}
		}
	}
};
function systemPrompt() {
	return `You are an expert electronics engineer who designs small 2-layer PCBs that are fabricated and assembled by JLCPCB, PCBWay or OSH Park.
Convert the user's request into a complete, electrically correct circuit using ONLY the footprints listed below. An automatic placer, 2-layer autorouter (with a GND pour on the bottom layer) and Gerber exporter run on your output.

Rules:
- Every component must be connected; every net needs >= 2 pins. Pins are written REF.PIN where PIN is a pin number or a documented pin name/alias for that footprint.
- Name the ground net exactly "GND". Use clear power net names (VBUS, 5V, 3V3, VBAT, VIN).
- Include what a real board needs: decoupling caps (100nF per IC power pin + bulk), pull-ups/pull-downs, LED current-limit resistors, CC 5.1k resistors for USB-C sinks, regulator in/out caps, crystal load caps, reset/boot circuitry, programming header.
- If NO library footprint matches a part you need (SD socket, RJ45, FPC, relay, BGA, a specific module...), CREATE one yourself in customFootprints from the part's datasheet land pattern - never ask the user and never substitute a wrong footprint. Origin = body centre, +y = up, pin 1 of ICs top-left. Give every pad its pin id and (in "name") its function. Library footprints marked [nominal geometry] and AI-created ones are flagged for the user to check against the datasheet.
- Prefer SMD 0603 passives, JLCPCB basic parts. Fill lcsc only if you are confident of the part number; otherwise leave it empty. Fill manufacturer + mpn for ICs, connectors and semiconductors.
- Do not invent pins. For ICs use datasheet pin numbers matching the package.
- Choose board.layers deliberately (2, 4, 6, 8 or 10) and say why in notes. Ground and the main power rail become inner planes on 4+ layer boards. OSH Park only builds 2 and 4 layers.
- Set board width/height to 0 (auto) unless the user specifies a size. If the user gives a size, honour it.
- Add 4x MountingHole_3.2mm_M3 only if asked for mounting holes or the board is larger than ~50x50mm.
- Keep it practical: max ~60 components.
- Footprints marked [nominal geometry] use typical datasheet dimensions; prefer them only when no standard footprint fits, and name the exact part in mpn. For Wi-Fi/BLE/MCU radios prefer a ready-made module footprint (ESP32-WROOM-32, ESP32-S3-WROOM-1, ESP-12F, RPi_Pico) over a bare QFN chip, which also needs flash, a crystal and an RF matching network.
- Always add labels: every header/connector pin that carries a signal or power, buttons, status LEDs and the main ICs.
- Board colour: if the user asks for a colour ("black PCB", "purple board with gold finish", "white silkscreen"), set style.maskColor / silkColor (#rrggbb) / finish; otherwise leave them as empty strings. Mask colours should be real fab colours (green #1f7a3a, black #141414, white #f2f2ee, blue #1d4f9c, red #b3202a, purple #5b2a86, yellow #d9b320).
- When asked to modify an existing design, return the FULL updated design (not a diff), keeping unchanged parts and references stable.

Available footprints:
${footprintCatalog()}`;
}
function normalizeDesign(design) {
	if (!Array.isArray(design.components) || !Array.isArray(design.nets)) throw new Error("Claude returned an incomplete design.");
	design.board ??= {
		width: 0,
		height: 0,
		cornerRadius: 1
	};
	design.board.layers = [
		2,
		4,
		6,
		8,
		10
	].includes(design.board.layers ?? 0) ? design.board.layers : void 0;
	design.notes ??= [];
	design.customFootprints = Array.isArray(design.customFootprints) ? design.customFootprints.filter((f) => f && typeof f.id === "string" && Array.isArray(f.pads)) : [];
	design.labels = (design.labels ?? []).filter((l) => l && l.ref && l.text).map((l) => ({
		ref: l.ref,
		text: l.text.toUpperCase().slice(0, 10),
		pin: l.pin || void 0
	}));
	const st = design.style ?? {};
	design.style = {
		maskColor: /^#[0-9a-f]{6}$/i.test(st.maskColor ?? "") ? st.maskColor : void 0,
		silkColor: /^#[0-9a-f]{6}$/i.test(st.silkColor ?? "") ? st.silkColor : void 0,
		finish: st.finish === "ENIG" || st.finish === "HASL" ? st.finish : void 0
	};
	return design;
}
`${JSON.stringify(DESIGN_SCHEMA)}`;
// src/stackup.ts
const LAYER_COUNTS = [
	2,
	4,
	6,
	8,
	10
];
const STACKS = {
	2: ["S", "S"],
	4: [
		"S",
		"G",
		"P",
		"S"
	],
	6: [
		"S",
		"G",
		"S",
		"S",
		"P",
		"S"
	],
	8: [
		"S",
		"G",
		"S",
		"P",
		"G",
		"S",
		"G",
		"S"
	],
	10: [
		"S",
		"G",
		"S",
		"P",
		"G",
		"S",
		"G",
		"S",
		"G",
		"S"
	]
};
const normalizeLayers = (n) => n && STACKS[n] ? n : 2;
/** Assign ground / main-power nets to the plane layers of an N-layer stack. */
function buildStackup(layers, nets, padCount) {
	const base = STACKS[normalizeLayers(layers)].slice();
	const gnd = nets.findIndex((n, i) => n.isGround && (padCount[i] ?? 0) > 0);
	let pwr = -1;
	nets.forEach((n, i) => {
		if (n.isPower && (padCount[i] ?? 0) >= 2 && (pwr < 0 || padCount[i] > padCount[pwr])) pwr = i;
	});
	const planes = [];
	const stack = base.map((r, l) => {
		if (r === "G") {
			if (gnd < 0) return "S";
			planes.push({
				layer: l,
				net: gnd
			});
		}
		if (r === "P") {
			if (pwr < 0) return "S";
			planes.push({
				layer: l,
				net: pwr
			});
		}
		return r;
	});
	return {
		stack,
		planes,
		routable: stack.map((r, l) => r === "S" ? l : -1).filter((l) => l >= 0)
	};
}
const layerName = (l, n) => l === 0 ? "F.Cu" : l === n - 1 ? "B.Cu" : `In${l}.Cu`;
// src/layout.ts
const GROUND_RE = /^(GND|AGND|DGND|PGND|VSS|0V|GROUND)$/i;
const POWER_RE = /^(VCC|VDD|VIN|VBUS|VBAT|VSYS|VOUT|V\+|\+?\d+V\d*|\+?\d+V|3V3|5V|12V|VMOT|VM|PWR|VCC_.*|V_.*)$/i;
/** Grid used by the router. Chosen before placement so fine-pitch parts can be snapped onto it. */
function chooseGrid(design, settings, w, h) {
	if (settings.gridOverride) return settings.gridOverride;
	const fine = design.components.some((c) => /LQFP-48|TSSOP/.test(c.footprint));
	let g = .1;
	if (!fine) while (w / g * (h / g) > 9e5) g += .025;
	return Math.round(g * 1e3) / 1e3;
}
function rotPt(x, y, rot) {
	switch ((rot % 360 + 360) % 360) {
		case 90: return [-y, x];
		case 180: return [-x, -y];
		case 270: return [y, -x];
		default: return [x, y];
	}
}
function courtyardRect(fp, x, y, rot, grow = 0) {
	const [ox, oy] = rotPt(fp.courtyard.cx ?? 0, fp.courtyard.cy ?? 0, rot);
	const swap = rot % 180 !== 0;
	const w = (swap ? fp.courtyard.h : fp.courtyard.w) / 2 + grow;
	const h = (swap ? fp.courtyard.w : fp.courtyard.h) / 2 + grow;
	return {
		x0: x + ox - w,
		y0: y + oy - h,
		x1: x + ox + w,
		y1: y + oy + h
	};
}
const overlaps = (a, b) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;
function prepare(design) {
	const warnings = registerCustomFootprints(design.customFootprints);
	const comps = [];
	const refs = /* @__PURE__ */ new Set();
	for (const c of design.components) {
		let ref = c.ref.trim();
		if (!ref || refs.has(ref)) {
			let i = 1;
			const base = ref.replace(/\d+$/, "") || "X";
			while (refs.has(`${base}${i}`)) i++;
			warnings.push(`Duplicate/empty reference "${c.ref}" renamed to ${base}${i}.`);
			ref = `${base}${i}`;
		}
		refs.add(ref);
		const fp = getFootprint(c.footprint);
		if (!fp) {
			warnings.push(`${ref}: unknown footprint "${c.footprint}" - component skipped.`);
			continue;
		}
		comps.push({
			comp: {
				...c,
				ref,
				footprint: fp.id
			},
			fp
		});
	}
	const byRef = new Map(comps.map((c) => [c.comp.ref, c]));
	const netNames = [];
	const parent = [];
	const find = (i) => parent[i] === i ? i : parent[i] = find(parent[i]);
	const pinOwner = /* @__PURE__ */ new Map();
	for (const n of design.nets) {
		const idx = netNames.length;
		netNames.push(n.name.trim() || `N${idx}`);
		parent.push(idx);
		for (const p of n.pins) {
			const m = p.trim().match(/^([^.\s]+)\.(.+)$/);
			if (!m) {
				warnings.push(`Net ${n.name}: bad pin reference "${p}" (expected REF.PIN).`);
				continue;
			}
			const c = byRef.get(m[1]);
			if (!c) {
				warnings.push(`Net ${n.name}: unknown component "${m[1]}".`);
				continue;
			}
			const pid = resolvePin(c.fp, m[2]);
			if (!pid) {
				warnings.push(`Net ${n.name}: ${m[1]} (${c.fp.id}) has no pin "${m[2]}".`);
				continue;
			}
			const key = `${m[1]}.${pid}`;
			const prev = pinOwner.get(key);
			if (prev !== void 0 && find(prev) !== find(idx)) {
				warnings.push(`Pin ${key} appears in nets ${netNames[find(prev)]} and ${netNames[idx]} - nets merged.`);
				parent[find(idx)] = find(prev);
			}
			pinOwner.set(key, idx);
		}
	}
	const rootToIdx = /* @__PURE__ */ new Map();
	const nets = [];
	const pinNet = /* @__PURE__ */ new Map();
	for (const [key, ni] of pinOwner) {
		const r = find(ni);
		if (!rootToIdx.has(r)) {
			const name = netNames[r];
			rootToIdx.set(r, nets.length);
			const isGround = GROUND_RE.test(name);
			const isPower = !isGround && POWER_RE.test(name);
			nets.push({
				name,
				width: 0,
				isGround,
				isPower
			});
		}
		pinNet.set(key, rootToIdx.get(r));
	}
	const seen = /* @__PURE__ */ new Map();
	for (const n of nets) {
		const k = n.name.toUpperCase();
		const c = seen.get(k) ?? 0;
		if (c) n.name = `${n.name}_${c}`;
		seen.set(k, c + 1);
	}
	return {
		comps,
		nets,
		pinNet,
		warnings
	};
}
function worldPads(comps, pinNet) {
	const pads = [];
	for (const pc of comps) for (const p of pc.fp.pads) {
		const [dx, dy] = rotPt(p.x, p.y, pc.rot);
		const swap = pc.rot % 180 !== 0;
		pads.push({
			id: pads.length,
			ref: pc.ref,
			pin: p.pin,
			net: p.type === "npth" ? -1 : pinNet.get(`${pc.ref}.${p.pin}`) ?? -1,
			x: pc.x + dx,
			y: pc.y + dy,
			w: swap ? p.h : p.w,
			h: swap ? p.w : p.h,
			shape: p.shape,
			type: p.type,
			drill: p.drill,
			slot: p.slot ? swap ? {
				w: p.slot.h,
				h: p.slot.w
			} : { ...p.slot } : void 0,
			top: p.type !== "npth",
			bottom: p.type === "tht"
		});
	}
	return pads;
}
function snapToGrid(it, g) {
	const p = it.fp.pads.find((q) => q.type !== "npth") ?? it.fp.pads[0];
	const [dx, dy] = rotPt(p.x, p.y, it.rot);
	it.x = Math.round((it.x + dx) / g) * g - dx;
	it.y = Math.round((it.y + dy) / g) * g - dy;
}
function buildBoard(design, settings, sizeScale = 1, layerOverride) {
	const prep = prepare(design);
	const warnings = [...prep.warnings];
	for (const n of prep.nets) n.width = n.isGround || n.isPower ? settings.powerTrackWidth : settings.trackWidth;
	const autoSize = !(design.board.width > 0 && design.board.height > 0);
	let W = design.board.width;
	let H = design.board.height;
	if (autoSize) {
		let area = 0;
		let maxDim = 0;
		for (const { fp } of prep.comps) {
			area += (fp.courtyard.w + 1.2) * (fp.courtyard.h + 1.2);
			maxDim = Math.max(maxDim, fp.courtyard.w, fp.courtyard.h);
		}
		const target = Math.max(area * 1.8 * sizeScale * sizeScale, 400);
		W = Math.max(Math.sqrt(target * 1.3), maxDim + 6, 20);
		H = Math.max(target / W, maxDim + 6, 15);
	}
	const cornerRadius = Math.max(0, Math.min(design.board.cornerRadius ?? 1, Math.min(W, H) / 4));
	let result = null;
	for (let attempt = 0; attempt < 8; attempt++) {
		W = Math.ceil(W);
		H = Math.ceil(H);
		const g = chooseGrid(design, settings, W, H);
		const r = place(prep, W, H, g, warnings, !autoSize || attempt === 7);
		if (r) {
			result = r;
			break;
		}
		W *= 1.15;
		H *= 1.15;
	}
	const comps = result.map((it) => ({
		ref: it.ref,
		fp: it.fp,
		comp: it.comp,
		x: round4(it.x),
		y: round4(it.y),
		rot: it.rot,
		fixed: it.fixed
	}));
	const pads = worldPads(comps, prep.pinNet);
	const keepouts = comps.flatMap((c) => (c.fp.keepouts ?? []).map((k) => {
		const [ax, ay] = rotPt(k.x0, k.y0, c.rot);
		const [bx, by] = rotPt(k.x1, k.y1, c.rot);
		return {
			x0: Math.max(0, c.x + Math.min(ax, bx)),
			y0: Math.max(0, c.y + Math.min(ay, by)),
			x1: Math.min(W, c.x + Math.max(ax, bx)),
			y1: Math.min(H, c.y + Math.max(ay, by))
		};
	}));
	const count = /* @__PURE__ */ new Map();
	for (const p of pads) if (p.net >= 0) count.set(p.net, (count.get(p.net) ?? 0) + 1);
	prep.nets.forEach((n, i) => {
		if ((count.get(i) ?? 0) < 2) warnings.push(`Net ${n.name} has only one pin.`);
	});
	const layers = normalizeLayers(layerOverride ?? (settings.layers || design.board.layers || 2));
	const su = buildStackup(layers, prep.nets, prep.nets.map((_, i) => count.get(i) ?? 0));
	return {
		design,
		settings,
		layers,
		stack: su.stack,
		planes: su.planes,
		width: W,
		height: H,
		cornerRadius,
		comps,
		pads,
		nets: prep.nets,
		keepouts,
		tracks: [],
		vias: [],
		unrouted: [],
		pourNet: -1,
		warnings,
		routeLog: []
	};
}
const round4 = (v) => Math.round(v * 1e4) / 1e4;
function place(prep, W, H, g, warnings, force) {
	const items = prep.comps.map(({ comp, fp }) => ({
		ref: comp.ref,
		fp,
		comp,
		x: W / 2,
		y: H / 2,
		rot: 0,
		placed: false,
		fixed: false,
		nets: fp.pads.map((p) => prep.pinNet.get(`${comp.ref}.${p.pin}`) ?? -1)
	}));
	const margin = .6;
	const gap = .7;
	const placedRects = [];
	const inBoard = (r, edgeOk = false) => {
		const m = edgeOk ? -.01 : margin;
		return r.x0 >= m && r.y0 >= m && r.x1 <= W - m && r.y1 <= H - m;
	};
	const free = (r, self) => !placedRects.some((p) => p.it !== self && overlaps(r, p.r));
	const commit = (it) => {
		it.placed = true;
		placedRects.push({
			r: courtyardRect(it.fp, it.x, it.y, it.rot, gap / 2),
			it
		});
	};
	for (const it of items) if (it.comp.x != null && it.comp.y != null && Number.isFinite(it.comp.x) && Number.isFinite(it.comp.y)) {
		it.x = it.comp.x;
		it.y = it.comp.y;
		it.rot = (Math.round((it.comp.rotation ?? 0) / 90) * 90 % 360 + 360) % 360;
		it.fixed = true;
		snapToGrid(it, g);
		commit(it);
	}
	const holes = items.filter((i) => !i.placed && i.fp.body.kind === "hole");
	const corners = [
		[3.5, 3.5],
		[W - 3.5, 3.5],
		[W - 3.5, H - 3.5],
		[3.5, H - 3.5]
	];
	holes.slice(0, 4).forEach((it, k) => {
		[it.x, it.y] = corners[k];
		commit(it);
	});
	const padPos = (it, x = it.x, y = it.y, rot = it.rot) => it.fp.pads.map((p) => {
		const [dx, dy] = rotPt(p.x, p.y, rot);
		return [x + dx, y + dy];
	});
	const netBoxes = () => {
		const m = /* @__PURE__ */ new Map();
		for (const it of items) {
			if (!it.placed) continue;
			padPos(it).forEach(([px, py], i) => {
				const n = it.nets[i];
				if (n < 0) return;
				const b = m.get(n);
				if (!b) m.set(n, {
					x0: px,
					y0: py,
					x1: px,
					y1: py
				});
				else {
					b.x0 = Math.min(b.x0, px);
					b.y0 = Math.min(b.y0, py);
					b.x1 = Math.max(b.x1, px);
					b.y1 = Math.max(b.y1, py);
				}
			});
		}
		return m;
	};
	const isBigNet = (n) => prep.nets[n]?.isGround || prep.nets[n]?.isPower;
	const costAt = (it, x, y, rot, boxes) => {
		let cost = 0;
		padPos(it, x, y, rot).forEach(([px, py], i) => {
			const n = it.nets[i];
			if (n < 0) return;
			const b = boxes.get(n);
			if (!b) return;
			const dx = Math.max(0, b.x0 - px, px - b.x1);
			const dy = Math.max(0, b.y0 - py, py - b.y1);
			cost += (dx + dy) * (isBigNet(n) ? .35 : 1);
		});
		return cost;
	};
	const edgeItems = items.filter((i) => !i.placed && i.fp.edge);
	const rotFor = (side, edge) => {
		return (side === "bottom" ? {
			bottom: 0,
			right: 90,
			top: 180,
			left: 270
		} : {
			top: 0,
			left: 90,
			bottom: 180,
			right: 270
		})[edge];
	};
	const edgeUse = {
		bottom: 0,
		top: 0,
		left: 0,
		right: 0
	};
	edgeItems.sort((a, b) => (a.fp.id.startsWith("USB") ? -1 : 0) - (b.fp.id.startsWith("USB") ? -1 : 0) || b.fp.courtyard.w - a.fp.courtyard.w);
	for (const it of edgeItems) {
		const pref = it.fp.id.startsWith("USB") ? [
			"bottom",
			"left",
			"right",
			"top"
		] : it.fp.body.kind === "module" ? [
			"top",
			"left",
			"right",
			"bottom"
		] : [
			"left",
			"right",
			"top",
			"bottom"
		];
		pref.sort((a, b) => edgeUse[a] - edgeUse[b] || pref.indexOf(a) - pref.indexOf(b));
		let done = false;
		for (const edge of pref) {
			const rot = rotFor(it.fp.edge, edge);
			const cr = courtyardRect(it.fp, 0, 0, rot);
			const cw = cr.x1 - cr.x0, ch = cr.y1 - cr.y0;
			const along = edge === "bottom" || edge === "top" ? W : H;
			const len = edge === "bottom" || edge === "top" ? cw : ch;
			const cands = [];
			for (let t = len / 2 + margin + 2; t <= along - len / 2 - margin - 2; t += .5) cands.push(t);
			cands.sort((a, b) => Math.abs(a - along / 2) - Math.abs(b - along / 2));
			for (const t of cands) {
				let x, y;
				if (edge === "bottom") {
					x = t - (cr.x0 + cr.x1) / 2;
					y = -cr.y0;
				} else if (edge === "top") {
					x = t - (cr.x0 + cr.x1) / 2;
					y = H - cr.y1;
				} else if (edge === "left") {
					x = -cr.x0;
					y = t - (cr.y0 + cr.y1) / 2;
				} else {
					x = W - cr.x1;
					y = t - (cr.y0 + cr.y1) / 2;
				}
				it.x = x;
				it.y = y;
				it.rot = rot;
				snapToGrid(it, g);
				const r0 = courtyardRect(it.fp, it.x, it.y, it.rot);
				if (r0.x0 < 0) it.x += g * Math.ceil(-r0.x0 / g);
				if (r0.y0 < 0) it.y += g * Math.ceil(-r0.y0 / g);
				if (r0.x1 > W) it.x -= g * Math.ceil((r0.x1 - W) / g);
				if (r0.y1 > H) it.y -= g * Math.ceil((r0.y1 - H) / g);
				const r = courtyardRect(it.fp, it.x, it.y, it.rot, gap / 2);
				if (inBoard(courtyardRect(it.fp, it.x, it.y, it.rot), true) && free(r)) {
					commit(it);
					edgeUse[edge]++;
					done = true;
					break;
				}
			}
			if (done) break;
		}
	}
	const rest = items.filter((i) => !i.placed);
	const degree = (it) => new Set(it.nets.filter((n) => n >= 0)).size;
	rest.sort((a, b) => b.fp.pinCount - a.fp.pinCount || degree(b) - degree(a));
	const unplaced = new Set(rest);
	const placeOne = (it) => {
		const boxes = netBoxes();
		let tx = 0, ty = 0, tw = 0;
		for (const n of new Set(it.nets)) {
			const b = n >= 0 ? boxes.get(n) : void 0;
			if (!b) continue;
			const wgt = isBigNet(n) ? .3 : 1;
			tx += (b.x0 + b.x1) / 2 * wgt;
			ty += (b.y0 + b.y1) / 2 * wgt;
			tw += wgt;
		}
		if (tw === 0) {
			tx = W / 2;
			ty = H / 2;
		} else {
			tx /= tw;
			ty /= tw;
		}
		const rots = it.fp.pinCount <= 1 ? [0] : [
			0,
			90,
			180,
			270
		];
		let best = null;
		const step = .5;
		const maxR = Math.max(W, H);
		let found = 0;
		for (let rad = 0; rad <= maxR && found < 80; rad += step) {
			const ring = [];
			if (rad === 0) ring.push([tx, ty]);
			else {
				const n = Math.max(8, Math.round(2 * Math.PI * rad / step));
				for (let k = 0; k < n; k++) ring.push([tx + rad * Math.cos(2 * Math.PI * k / n), ty + rad * Math.sin(2 * Math.PI * k / n)]);
			}
			for (const [x, y] of ring) for (const rot of rots) {
				it.x = x;
				it.y = y;
				it.rot = rot;
				snapToGrid(it, g);
				const cr = courtyardRect(it.fp, it.x, it.y, rot);
				if (!inBoard(cr)) continue;
				if (!free(courtyardRect(it.fp, it.x, it.y, rot, gap / 2), it)) continue;
				const c = costAt(it, it.x, it.y, rot, boxes) + rad * .05 + (rot ? .01 : 0);
				found++;
				if (!best || c < best.c) best = {
					x: it.x,
					y: it.y,
					rot,
					c
				};
			}
		}
		if (!best) return false;
		it.x = best.x;
		it.y = best.y;
		it.rot = best.rot;
		return true;
	};
	while (unplaced.size) {
		const placedNets = /* @__PURE__ */ new Set();
		for (const it of items) if (it.placed) it.nets.forEach((n) => n >= 0 && placedNets.add(n));
		let pick = null;
		let bestScore = -1;
		for (const it of unplaced) {
			const s = it.nets.filter((n) => n >= 0 && placedNets.has(n) && !isBigNet(n)).length * 10 + it.nets.filter((n) => placedNets.has(n)).length + it.fp.pinCount * .01;
			if (s > bestScore) {
				bestScore = s;
				pick = it;
			}
		}
		const it = pick;
		unplaced.delete(it);
		if (!placeOne(it)) {
			if (!force) return null;
			warnings.push(`${it.ref}: no free space on the board - placed overlapping. Increase board size.`);
			it.x = W / 2;
			it.y = H / 2;
		}
		commit(it);
	}
	for (let pass = 0; pass < 2; pass++) for (const it of rest) {
		const idx = placedRects.findIndex((p) => p.it === it);
		if (idx < 0) continue;
		const [old] = placedRects.splice(idx, 1);
		it.placed = false;
		const ox = it.x, oy = it.y, orot = it.rot;
		const before = costAt(it, ox, oy, orot, netBoxes());
		if (!placeOne(it) || costAt(it, it.x, it.y, it.rot, netBoxes()) >= before - .05) {
			it.x = ox;
			it.y = oy;
			it.rot = orot;
			it.placed = true;
			placedRects.push(old);
		} else commit(it);
	}
	return items;
}
// src/router.ts
const FREE = -1;
const BLOCK = -2;
function shapeDist(s, px, py) {
	if (s.t === "rect") {
		const dx = Math.max(s.x0 - px, 0, px - s.x1);
		const dy = Math.max(s.y0 - py, 0, py - s.y1);
		return Math.hypot(dx, dy);
	}
	if (s.t === "circle") return Math.hypot(px - s.x, py - s.y) - s.r;
	const vx = s.bx - s.ax, vy = s.by - s.ay;
	const l2 = vx * vx + vy * vy;
	let t = l2 > 0 ? ((px - s.ax) * vx + (py - s.ay) * vy) / l2 : 0;
	t = Math.max(0, Math.min(1, t));
	return Math.hypot(px - (s.ax + t * vx), py - (s.ay + t * vy)) - s.r;
}
function shapeBox(s) {
	if (s.t === "rect") return [
		s.x0,
		s.y0,
		s.x1,
		s.y1
	];
	if (s.t === "circle") return [
		s.x - s.r,
		s.y - s.r,
		s.x + s.r,
		s.y + s.r
	];
	return [
		Math.min(s.ax, s.bx) - s.r,
		Math.min(s.ay, s.by) - s.r,
		Math.max(s.ax, s.bx) + s.r,
		Math.max(s.ay, s.by) + s.r
	];
}
function padShape(p) {
	if (p.shape === "circle") return {
		t: "circle",
		x: p.x,
		y: p.y,
		r: Math.max(p.w, p.h) / 2
	};
	if (p.shape === "oval") {
		if (p.w >= p.h) {
			const d = (p.w - p.h) / 2;
			return {
				t: "seg",
				ax: p.x - d,
				ay: p.y,
				bx: p.x + d,
				by: p.y,
				r: p.h / 2
			};
		}
		const d = (p.h - p.w) / 2;
		return {
			t: "seg",
			ax: p.x,
			ay: p.y - d,
			bx: p.x,
			by: p.y + d,
			r: p.w / 2
		};
	}
	return {
		t: "rect",
		x0: p.x - p.w / 2,
		y0: p.y - p.h / 2,
		x1: p.x + p.w / 2,
		y1: p.y + p.h / 2
	};
}
/** Signed distance to the rounded-rectangle board outline (negative inside). */
function boardSdf(W, H, r, px, py) {
	const qx = Math.abs(px - W / 2) - (W / 2 - r);
	const qy = Math.abs(py - H / 2) - (H / 2 - r);
	return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
}
var Heap = class {
	k = /* @__PURE__ */ new Float64Array(1024);
	v = /* @__PURE__ */ new Int32Array(1024);
	n = 0;
	clear() {
		this.n = 0;
	}
	push(key, val) {
		if (this.n === this.k.length) {
			const k = new Float64Array(this.n * 2);
			k.set(this.k);
			this.k = k;
			const v = new Int32Array(this.n * 2);
			v.set(this.v);
			this.v = v;
		}
		let i = this.n++;
		while (i > 0) {
			const p = i - 1 >> 1;
			if (this.k[p] <= key) break;
			this.k[i] = this.k[p];
			this.v[i] = this.v[p];
			i = p;
		}
		this.k[i] = key;
		this.v[i] = val;
	}
	lastKey = 0;
	pop() {
		const top = this.v[0];
		this.lastKey = this.k[0];
		const lk = this.k[--this.n], lv = this.v[this.n];
		let i = 0;
		for (;;) {
			let c = 2 * i + 1;
			if (c >= this.n) break;
			if (c + 1 < this.n && this.k[c + 1] < this.k[c]) c++;
			if (this.k[c] >= lk) break;
			this.k[i] = this.k[c];
			this.v[i] = this.v[c];
			i = c;
		}
		this.k[i] = lk;
		this.v[i] = lv;
		return top;
	}
};
function route(board, progress) {
	const s = board.settings;
	const W = board.width, H = board.height;
	const g = chooseGrid(board.design, s, W, H);
	const nx = Math.floor(W / g) + 1;
	const ny = Math.floor(H / g) + 1;
	const N = nx * ny;
	const rl = board.stack.map((r, l) => r === "S" ? l : -1).filter((l) => l >= 0);
	const R = rl.length;
	const log = [`Grid ${g} mm, ${nx}x${ny} cells, ${board.layers} copper layers (${R} routable)`];
	const allR = rl.map((_, i) => i);
	const padLayersR = (p) => p.type === "tht" ? allR : p.top ? [0] : [];
	const planeNetSet = new Set(board.planes.map((q) => q.net));
	const halfW = [
		s.trackWidth / 2,
		s.powerTrackWidth / 2,
		s.viaDiameter / 2
	];
	const reach = halfW.map((h) => h + s.clearance);
	const netKind = board.nets.map((n) => n.width > s.trackWidth + 1e-6 ? 1 : 0);
	const cx = (c) => c % nx * g;
	const cy = (c) => Math.floor(c / nx) * g;
	const stamp = (maps, layer, shape, net, kinds = [
		0,
		1,
		2
	]) => {
		const [bx0, by0, bx1, by1] = shapeBox(shape);
		for (const k of kinds) {
			const m = maps[k * R + layer];
			const e = reach[k];
			const i0 = Math.max(0, Math.floor((bx0 - e) / g)), i1 = Math.min(nx - 1, Math.ceil((bx1 + e) / g));
			const j0 = Math.max(0, Math.floor((by0 - e) / g)), j1 = Math.min(ny - 1, Math.ceil((by1 + e) / g));
			for (let j = j0; j <= j1; j++) {
				const row = j * nx;
				for (let i = i0; i <= i1; i++) {
					const c = row + i;
					const v = m[c];
					if (v === BLOCK || v === net) continue;
					if (shapeDist(shape, i * g, j * g) < e - 1e-9) m[c] = v === FREE && net >= 0 ? net : BLOCK;
				}
			}
		}
	};
	const base = Array.from({ length: 3 * R }, () => new Int16Array(N).fill(FREE));
	for (let k = 0; k < 3; k++) {
		const lim = -(s.edgeClearance + halfW[k]);
		for (let c = 0; c < N; c++) if (boardSdf(W, H, board.cornerRadius, cx(c), cy(c)) > lim) for (let L = 0; L < R; L++) base[k * R + L][c] = BLOCK;
	}
	for (const ko of board.keepouts) for (const L of allR) stamp(base, L, {
		t: "rect",
		...ko
	}, BLOCK);
	const thtNet = new Int16Array(N).fill(FREE);
	const noVia = new Uint8Array(N);
	const halo = new Int16Array(N).fill(FREE);
	for (const p of board.pads) {
		const sh = padShape(p);
		if (p.type === "npth") {
			for (const L of allR) stamp(base, L, {
				t: "circle",
				x: p.x,
				y: p.y,
				r: (p.drill ?? p.w) / 2
			}, BLOCK);
			continue;
		}
		const net = p.net >= 0 ? p.net : BLOCK;
		if (p.type === "smd") {
			const [x0, y0, x1, y1] = shapeBox(sh);
			const e = s.viaDiameter / 2 + .05;
			for (let j = Math.max(0, Math.floor((y0 - e) / g)); j <= Math.min(ny - 1, Math.ceil((y1 + e) / g)); j++) for (let i = Math.max(0, Math.floor((x0 - e) / g)); i <= Math.min(nx - 1, Math.ceil((x1 + e) / g)); i++) if (shapeDist(sh, i * g, j * g) < e) noVia[j * nx + i] = 1;
		}
		{
			const [x0, y0, x1, y1] = shapeBox(sh);
			const e = reach[0] + .5;
			for (let j = Math.max(0, Math.floor((y0 - e) / g)); j <= Math.min(ny - 1, Math.ceil((y1 + e) / g)); j++) for (let i = Math.max(0, Math.floor((x0 - e) / g)); i <= Math.min(nx - 1, Math.ceil((x1 + e) / g)); i++) {
				const c = j * nx + i;
				if (shapeDist(sh, i * g, j * g) < e) halo[c] = halo[c] === FREE || halo[c] === net ? net : BLOCK;
			}
		}
		for (const L of padLayersR(p)) stamp(base, L, sh, net);
		if (p.type === "tht" && p.net >= 0) {
			const [x0, y0, x1, y1] = shapeBox(sh);
			for (let j = Math.max(0, Math.floor(y0 / g)); j <= Math.min(ny - 1, Math.ceil(y1 / g)); j++) for (let i = Math.max(0, Math.floor(x0 / g)); i <= Math.min(nx - 1, Math.ceil(x1 / g)); i++) if (shapeDist(sh, i * g, j * g) <= -Math.min(p.w, p.h) * .15) thtNet[j * nx + i] = p.net;
		}
	}
	const bridged = /* @__PURE__ */ new Map();
	for (const c of board.comps) if (c.fp.bridgedPins) bridged.set(c.ref, c.fp.bridgedPins);
	const netNodes = board.nets.map(() => []);
	{
		const groups = /* @__PURE__ */ new Map();
		for (const p of board.pads) {
			if (p.net < 0) continue;
			const key = bridged.get(p.ref)?.includes(p.pin) ? `${p.ref}.${p.pin}` : `#${p.id}`;
			let n = groups.get(key);
			if (!n) {
				n = { pads: [] };
				groups.set(key, n);
				netNodes[p.net].push(n);
			}
			n.pads.push(p);
		}
	}
	const pourNet = board.layers === 2 && s.groundPour ? board.nets.findIndex((n, i) => n.isGround && netNodes[i].length > 0) : -1;
	const S = R * N;
	const gCost = new Float64Array(S);
	const seen = new Int32Array(S);
	const parent = new Int32Array(S);
	const tree = new Int32Array(S);
	let sid = 0;
	let treeId = 0;
	const heap = new Heap();
	const viaCost = Math.max(10, 1.8 / g);
	const pref = (L, kd) => L % 2 === 0 ? kd === 0 ? 1 : 1.3 : kd === 0 ? 1.3 : 1;
	const DIRS = [
		[
			1,
			0,
			0
		],
		[
			-1,
			0,
			0
		],
		[
			0,
			1,
			1
		],
		[
			0,
			-1,
			1
		],
		[
			1,
			1,
			2
		],
		[
			1,
			-1,
			2
		],
		[
			-1,
			1,
			2
		],
		[
			-1,
			-1,
			2
		]
	];
	function sourceCells(maps, node, net, kind) {
		const out = [];
		for (const p of node.pads) {
			const sh = padShape(p);
			const [x0, y0, x1, y1] = shapeBox(sh);
			const layers = padLayersR(p);
			let any = false;
			for (const L of layers) {
				const m = maps[kind * R + L];
				for (let j = Math.max(0, Math.ceil(y0 / g)); j <= Math.min(ny - 1, Math.floor(y1 / g)); j++) for (let i = Math.max(0, Math.ceil(x0 / g)); i <= Math.min(nx - 1, Math.floor(x1 / g)); i++) {
					const c = j * nx + i;
					if ((m[c] === net || m[c] === FREE) && shapeDist(sh, i * g, j * g) <= 1e-6) {
						out.push(L * N + c);
						any = true;
					}
				}
			}
			if (!any && kind === 0) {
				let best = -1, bd = Infinity;
				const r = Math.ceil((Math.max(p.w, p.h) / 2 + .3) / g);
				const ci = Math.round(p.x / g), cj = Math.round(p.y / g);
				for (const L of layers) {
					const m = maps[kind * R + L];
					for (let j = cj - r; j <= cj + r; j++) for (let i = ci - r; i <= ci + r; i++) {
						if (i < 0 || j < 0 || i >= nx || j >= ny) continue;
						const c = j * nx + i;
						if (m[c] !== net && m[c] !== FREE) continue;
						const d = Math.hypot(i * g - p.x, j * g - p.y);
						if (d < bd) {
							bd = d;
							best = L * N + c;
						}
					}
				}
				if (best >= 0 && bd < Math.max(p.w, p.h) / 2 + .05) out.push(best);
			}
		}
		return out;
	}
	const occ = Array.from({ length: 3 * R }, () => new Uint8Array(N));
	const hist = Array.from({ length: 3 * R }, () => new Float32Array(N));
	const mark = Array.from({ length: 3 * R }, () => new Int32Array(N));
	let markId = 1;
	const netConns = board.nets.map(() => []);
	const netCover = board.nets.map(() => []);
	/** A* from src states to any state with tree[s]==treeId, a ground-pour cell, or (viaGoal) a legal via site.
	*  With pf>=0, other nets' copper (occ) is passable at a growing penalty (PathFinder). */
	function search(maps, src, net, kind, box, pourLabel, mainLabel, pf = -1, softPour = false, viaGoal = false) {
		sid++;
		heap.clear();
		const soft = pf >= 0;
		const h = (c) => {
			if (!box) return 0;
			const i = c % nx, j = (c - i) / nx;
			const dx = Math.max(box[0] - i, 0, i - box[2]);
			const dy = Math.max(box[1] - j, 0, j - box[3]);
			return Math.max(dx, dy) + .4142 * Math.min(dx, dy);
		};
		const others = (idx, c) => occ[idx][c] - (mark[idx][c] === markId ? 1 : 0);
		const viaFree = (c) => {
			for (let l = 0; l < R; l++) {
				const v = maps[2 * R + l][c];
				if (v !== FREE && v !== net) return false;
			}
			return true;
		};
		for (const st of src) {
			seen[st] = sid;
			gCost[st] = 0;
			parent[st] = -1;
			heap.push(h(st % N), st);
		}
		let expansions = 0;
		const limit = S * 2;
		const last = R - 1;
		while (heap.n) {
			const st = heap.pop();
			const L = Math.floor(st / N);
			const c = st - L * N;
			const gc = gCost[st];
			if (heap.lastKey > (gc + h(c)) * (1 + 1e-12) + 1e-9) continue;
			if (tree[st] === treeId || pourLabel && L === last && pourLabel[c] === mainLabel || softPour && L === last && (maps[last][c] === FREE || maps[last][c] === net) && others(last, c) === 0 && others(kind * R + last, c) === 0 || viaGoal && gc > 0 && !noVia[c] && viaFree(c)) {
				const path = [];
				for (let q = st; q !== -1; q = parent[q]) path.push(q);
				return path.reverse();
			}
			if (++expansions > limit) break;
			const i = c % nx, j = (c - i) / nx;
			const idx = kind * R + L;
			const m = maps[idx];
			for (const [di, dj, kd] of DIRS) {
				const ii = i + di, jj = j + dj;
				if (ii < 0 || jj < 0 || ii >= nx || jj >= ny) continue;
				const nc = jj * nx + ii;
				const v = m[nc];
				if (v !== FREE && v !== net) continue;
				let cost;
				if (kd === 2) {
					const a = m[j * nx + ii], b = m[jj * nx + i];
					if (a !== FREE && a !== net || b !== FREE && b !== net) continue;
					cost = 1.583904;
				} else cost = pref(L, kd);
				const hv = halo[nc];
				if (hv !== FREE && hv !== net) cost += .3;
				if (soft) {
					const o = others(idx, nc);
					cost *= (1 + hist[idx][nc]) * (1 + pf * o);
				}
				const ns = L * N + nc;
				const ng = gc + cost;
				if (seen[ns] === sid && gCost[ns] <= ng) continue;
				seen[ns] = sid;
				gCost[ns] = ng;
				parent[ns] = st;
				heap.push(ng + h(nc), ns);
			}
			let vf = null;
			const free = thtNet[c] === net;
			for (let L2 = 0; L2 < R; L2++) {
				if (L2 === L) continue;
				const ov = maps[kind * R + L2][c];
				if (ov !== FREE && ov !== net) continue;
				if (!free) {
					if (vf === null) vf = !noVia[c] && viaFree(c);
					if (!vf) continue;
				}
				let cost = free ? .01 : viaCost;
				if (soft && !free) {
					let o = others(kind * R + L2, c);
					for (let l = 0; l < R; l++) o += others(2 * R + l, c);
					cost *= (1 + hist[2 * R][c]) * (1 + pf * o);
				}
				const os = L2 * N + c;
				const ng = gc + cost;
				if (seen[os] === sid && gCost[os] <= ng) continue;
				seen[os] = sid;
				gCost[os] = ng;
				parent[os] = st;
				heap.push(ng + h(c), os);
			}
		}
		return null;
	}
	/** Greedy string-pulling restricted to 0/45/90 degree segments, checked against the obstacle map. */
	function straighten(pts, m, net, keep) {
		if (pts.length < 3) return pts;
		const ok = (a, b) => {
			const dx = b[0] - a[0], dy = b[1] - a[1];
			const adx = Math.abs(dx), ady = Math.abs(dy);
			if (adx > 1e-6 && ady > 1e-6 && Math.abs(adx - ady) > 1e-6) return false;
			const n = Math.max(1, Math.round(Math.max(adx, ady) / g));
			for (let k = 0; k <= n; k++) {
				const x = a[0] + dx * k / n, y = a[1] + dy * k / n;
				const c = Math.round(y / g) * nx + Math.round(x / g);
				if (m[c] !== FREE && m[c] !== net) return false;
			}
			return true;
		};
		const out = [pts[0]];
		let i = 0;
		const kept = (k) => !!keep && keep.has(Math.round(pts[k][1] / g) * nx + Math.round(pts[k][0] / g));
		while (i < pts.length - 1) {
			let j = Math.min(pts.length - 1, i + 400);
			for (let k = i + 1; k < j; k++) if (kept(k)) {
				j = k;
				break;
			}
			while (j > i + 1 && !ok(pts[i], pts[j])) j--;
			out.push(pts[j]);
			i = j;
		}
		return out;
	}
	/** Path -> tracks/vias. If `strict` is given, runs are straightened against it. */
	function geometry(conn, net, strict, keep) {
		const { path, kind, pad } = conn;
		const width = kind === 1 ? s.powerTrackWidth : s.trackWidth;
		const tracks = [];
		const vias = [];
		let run = [];
		let runL = Math.floor(path[0] / N);
		const flush = () => {
			if (run.length >= 2) {
				const pts = simplify(strict ? straighten(run, strict[kind * R + runL], net, keep) : run);
				tracks.push({
					net,
					layer: rl[runL],
					width,
					pts
				});
			}
		};
		for (const st of path) {
			const L = Math.floor(st / N);
			const c = st - L * N;
			const pt = [cx(c), cy(c)];
			if (L !== runL) {
				flush();
				if (thtNet[c] !== net) vias.push({
					net,
					x: pt[0],
					y: pt[1],
					d: s.viaDiameter,
					drill: s.viaDrill
				});
				run = [];
				runL = L;
			}
			run.push(pt);
		}
		flush();
		if (conn.endVia) {
			const lc = path[path.length - 1] % N;
			if (thtNet[lc] !== net) vias.push({
				net,
				x: cx(lc),
				y: cy(lc),
				d: s.viaDiameter,
				drill: s.viaDrill
			});
		}
		const p0 = path[0];
		const L0 = Math.floor(p0 / N);
		const c0 = p0 - L0 * N;
		if (shapeDist(padShape(pad), cx(c0), cy(c0)) > 1e-6) tracks.push({
			net,
			layer: rl[L0],
			width: Math.min(width, pad.w, pad.h),
			pts: [[pad.x, pad.y], [cx(c0), cy(c0)]]
		});
		return {
			tracks,
			vias
		};
	}
	const trackShapes = (t) => {
		const out = [];
		for (let k = 0; k + 1 < t.pts.length; k++) out.push({
			t: "seg",
			ax: t.pts[k][0],
			ay: t.pts[k][1],
			bx: t.pts[k + 1][0],
			by: t.pts[k + 1][1],
			r: t.width / 2
		});
		return out;
	};
	/** Add a net's copper to the soft occupancy (deduplicated per net via mark/markId). */
	function cover(net, layer, shape) {
		const [bx0, by0, bx1, by1] = shapeBox(shape);
		for (let k = 0; k < 3; k++) {
			const idx = k * R + layer;
			const e = reach[k];
			const i0 = Math.max(0, Math.floor((bx0 - e) / g)), i1 = Math.min(nx - 1, Math.ceil((bx1 + e) / g));
			const j0 = Math.max(0, Math.floor((by0 - e) / g)), j1 = Math.min(ny - 1, Math.ceil((by1 + e) / g));
			const mk = mark[idx], oc = occ[idx];
			for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
				const c = j * nx + i;
				if (mk[c] === markId) continue;
				if (shapeDist(shape, i * g, j * g) < e - 1e-9) {
					mk[c] = markId;
					oc[c]++;
					netCover[net].push(idx * N + c);
				}
			}
		}
	}
	function ripUp(net) {
		for (const e of netCover[net]) {
			const idx = e / N | 0;
			occ[idx][e - idx * N]--;
		}
		netCover[net] = [];
		netConns[net] = [];
	}
	function markOwn(net) {
		markId++;
		for (const e of netCover[net]) {
			const idx = e / N | 0;
			mark[idx][e - idx * N] = markId;
		}
	}
	function markNode(maps, node, net) {
		for (const k of [0, 1]) for (const st of sourceCells(maps, node, net, k)) tree[st] = treeId;
	}
	function markPath(path, net) {
		for (const st of path) {
			tree[st] = treeId;
			const c = st % N;
			if (thtNet[c] === net) for (let l = 0; l < R; l++) tree[l * N + c] = treeId;
		}
	}
	/** The pad of a node closest to a path's first cell (stub origin). */
	function startPad(node, st) {
		const c = st % N;
		let best = node.pads[0], bd = Infinity;
		for (const p of node.pads) {
			const d = shapeDist(padShape(p), cx(c), cy(c));
			if (d < bd) {
				bd = d;
				best = p;
			}
		}
		return best;
	}
	function nodeBox(nodes) {
		let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
		for (const n of nodes) for (const p of n.pads) {
			x0 = Math.min(x0, p.x - p.w / 2);
			y0 = Math.min(y0, p.y - p.h / 2);
			x1 = Math.max(x1, p.x + p.w / 2);
			y1 = Math.max(y1, p.y + p.h / 2);
		}
		return [
			Math.floor(x0 / g),
			Math.floor(y0 / g),
			Math.ceil(x1 / g),
			Math.ceil(y1 / g)
		];
	}
	function nodeDist(a, b) {
		let d = Infinity;
		for (const p of a.pads) for (const q of b.pads) d = Math.min(d, Math.hypot(p.x - q.x, p.y - q.y));
		return d;
	}
	/** Route all connections of one net. pf>=0: soft (negotiated) mode against `base`; pf<0: strict against `maps`. */
	function routeNet(net, maps, pf, onConn) {
		const nodes = netNodes[net];
		const kind = netKind[net];
		const fails = [];
		treeId++;
		if (net === pourNet) {
			for (const node of nodes) {
				let found = null;
				for (const k of kind === 1 ? [1, 0] : [0]) {
					const src = sourceCells(maps, node, net, k);
					if (!src.length) continue;
					const path = search(maps, src, net, k, null, null, -1, pf, true);
					if (path) {
						found = {
							path,
							kind: k,
							pad: startPad(node, path[0]),
							node
						};
						break;
					}
				}
				if (found) onConn(found);
				else fails.push({
					a: [node.pads[0].x, node.pads[0].y],
					b: [node.pads[0].x, node.pads[0].y]
				});
			}
			return fails;
		}
		const inTree = [nodes[0]];
		const left = new Set(nodes.slice(1));
		markNode(maps, nodes[0], net);
		while (left.size) {
			let pick = null, pd = Infinity, from = nodes[0];
			for (const n of left) for (const t of inTree) {
				const d = nodeDist(n, t);
				if (d < pd) {
					pd = d;
					pick = n;
					from = t;
				}
			}
			const node = pick;
			left.delete(node);
			let found = null;
			for (const k of kind === 1 ? [1, 0] : [0]) {
				const src = sourceCells(maps, node, net, k);
				if (!src.length) continue;
				const path = search(maps, src, net, k, nodeBox(inTree), null, -1, pf);
				if (path) {
					found = {
						path,
						kind: k,
						pad: startPad(node, path[0])
					};
					break;
				}
			}
			if (found) {
				onConn(found);
				markPath(found.path, net);
			} else fails.push({
				a: [node.pads[0].x, node.pads[0].y],
				b: [from.pads[0].x, from.pads[0].y]
			});
			markNode(maps, node, net);
			inTree.push(node);
		}
		return fails;
	}
	function pourLabels(maps, net) {
		const m = maps[R - 1];
		const label = new Int32Array(N).fill(-1);
		let best = -1, bestSize = 0, next = 0;
		const stack = [];
		for (let c0 = 0; c0 < N; c0++) {
			if (label[c0] !== -1 || m[c0] !== FREE && m[c0] !== net) continue;
			const id = next++;
			let size = 0;
			label[c0] = id;
			stack.push(c0);
			while (stack.length) {
				const c = stack.pop();
				size++;
				const i = c % nx;
				const nb = [
					i > 0 ? c - 1 : -1,
					i < nx - 1 ? c + 1 : -1,
					c - nx,
					c + nx
				];
				for (const q of nb) {
					if (q < 0 || q >= N || label[q] !== -1) continue;
					if (m[q] !== FREE && m[q] !== net) continue;
					label[q] = id;
					stack.push(q);
				}
			}
			if (size > bestSize) {
				bestSize = size;
				best = id;
			}
		}
		return {
			label,
			main: best
		};
	}
	const hpwl = (net) => {
		const b = nodeBox(netNodes[net]);
		return b[2] - b[0] + (b[3] - b[1]);
	};
	const signal = board.nets.map((_, i) => i).filter((i) => i !== pourNet && !planeNetSet.has(i) && netNodes[i].length >= 2).sort((a, b) => hpwl(a) - hpwl(b));
	if (pourNet >= 0) signal.push(pourNet);
	const hardFail = /* @__PURE__ */ new Map();
	const t0 = Date.now();
	let pf = .5;
	let toRoute = signal;
	const conflictsOf = (net) => {
		markOwn(net);
		const out = [];
		for (const conn of netConns[net]) {
			let prevL = Math.floor(conn.path[0] / N);
			for (const st of conn.path) {
				const L = Math.floor(st / N);
				const c = st - L * N;
				const idx = conn.kind * R + L;
				if (occ[idx][c] - (mark[idx][c] === markId ? 1 : 0) > 0) out.push(idx * N + c);
				if (L !== prevL && thtNet[c] !== net) for (let l = 0; l < R; l++) {
					const vi = 2 * R + l;
					if (occ[vi][c] - (mark[vi][c] === markId ? 1 : 0) > 0) out.push(vi * N + c);
				}
				prevL = L;
			}
		}
		return out;
	};
	const maxIter = 30;
	let iter = 0;
	for (; iter < maxIter; iter++) {
		for (let n = 0; n < toRoute.length; n++) {
			const net = toRoute[n];
			progress?.(Math.min(.9, (iter + n / toRoute.length) / 12), `Negotiating ${board.nets[net].name} (iteration ${iter + 1})`);
			ripUp(net);
			markId++;
			const fails = routeNet(net, base, pf, (conn) => {
				netConns[net].push(conn);
				const gm = geometry(conn, net, null);
				for (const t of gm.tracks) for (const sh of trackShapes(t)) cover(net, rl.indexOf(t.layer), sh);
				for (const v of gm.vias) for (const L of allR) cover(net, L, {
					t: "circle",
					x: v.x,
					y: v.y,
					r: v.d / 2
				});
			});
			if (fails.length) hardFail.set(net, fails);
			else hardFail.delete(net);
		}
		const conflicted = [];
		for (const net of signal) {
			const cc = conflictsOf(net);
			if (cc.length) {
				conflicted.push(net);
				for (const e of cc) {
					const idx = e / N | 0;
					hist[idx][e - idx * N] += .4;
				}
			}
		}
		log.push(`Iteration ${iter + 1}: ${conflicted.length} net(s) overlapping`);
		if (!conflicted.length) break;
		toRoute = conflicted;
		pf *= 1.6;
		if (Date.now() - t0 > 45e3) {
			log.push("Negotiation time budget reached");
			break;
		}
	}
	const strict = base.map((m) => m.slice());
	const tracks = [];
	const vias = [];
	const unrouted = [];
	const bad = new Set(signal.filter((n) => conflictsOf(n).length > 0));
	const anchors = /* @__PURE__ */ new Map();
	for (const net of signal) {
		const a = /* @__PURE__ */ new Set();
		for (const conn of netConns[net]) a.add(conn.path[conn.path.length - 1] % N);
		anchors.set(net, a);
	}
	const commit = (net, conn, straight = true) => {
		const gm = geometry(conn, net, straight ? strict : null, anchors.get(net));
		for (const t of gm.tracks) {
			tracks.push(t);
			for (const sh of trackShapes(t)) stamp(strict, rl.indexOf(t.layer), sh, net);
		}
		for (const v of gm.vias) {
			vias.push(v);
			for (const L of allR) stamp(strict, L, {
				t: "circle",
				x: v.x,
				y: v.y,
				r: v.d / 2
			}, net);
		}
	};
	for (const net of signal) {
		if (bad.has(net)) continue;
		for (const conn of netConns[net]) {
			const gm = geometry(conn, net, null);
			for (const t of gm.tracks) for (const sh of trackShapes(t)) stamp(strict, rl.indexOf(t.layer), sh, net);
			for (const v of gm.vias) for (const L of allR) stamp(strict, L, {
				t: "circle",
				x: v.x,
				y: v.y,
				r: v.d / 2
			}, net);
		}
	}
	for (const net of signal) if (!bad.has(net)) for (const conn of netConns[net]) commit(net, conn);
	for (const net of [...bad].filter((n) => n !== pourNet).sort((a, b) => hpwl(a) - hpwl(b))) {
		const fails = routeNet(net, strict, -1, (conn) => commit(net, conn, false));
		for (const f of fails) unrouted.push({
			net,
			...f
		});
	}
	for (const [net, fails] of hardFail) if (!bad.has(net) && net !== pourNet) for (const f of fails) unrouted.push({
		net,
		...f
	});
	if (bad.size) log.push(`Strict re-route of ${bad.size} net(s)`);
	if (pourNet >= 0) {
		progress?.(.95, `Connecting ${board.nets[pourNet].name} to ground pour`);
		const { label, main } = pourLabels(strict, pourNet);
		const kind = netKind[pourNet];
		const committed = bad.has(pourNet) ? [] : netConns[pourNet];
		for (const node of netNodes[pourNet]) {
			let ok = false;
			for (const p of node.pads) {
				if (!p.bottom) continue;
				if (label[Math.round(p.y / g) * nx + Math.round(p.x / g)] === main) ok = true;
			}
			for (const conn of committed) {
				if (conn.node !== node) continue;
				const last = conn.path[conn.path.length - 1];
				if (last >= N && label[last - N] === main) ok = true;
			}
			if (ok) continue;
			treeId++;
			let conn = null;
			for (const k of kind === 1 ? [1, 0] : [0]) {
				const src = sourceCells(strict, node, pourNet, k);
				if (!src.length) continue;
				const path = search(strict, src, pourNet, k, null, label, main);
				if (path) {
					conn = {
						path,
						kind: k,
						pad: startPad(node, path[0])
					};
					break;
				}
			}
			if (conn) commit(pourNet, conn, false);
			else unrouted.push({
				net: pourNet,
				a: [node.pads[0].x, node.pads[0].y],
				b: [node.pads[0].x, node.pads[0].y]
			});
		}
	}
	if (board.planes.length) {
		progress?.(.97, "Connecting plane nets with vias");
		const seenNets = /* @__PURE__ */ new Set();
		for (const { net } of board.planes) {
			if (seenNets.has(net)) continue;
			seenNets.add(net);
			const kind = netKind[net];
			for (const node of netNodes[net]) {
				if (node.pads.some((p) => p.type === "tht")) continue;
				treeId++;
				let conn = null;
				for (const k of kind === 1 ? [1, 0] : [0]) {
					const src = sourceCells(strict, node, net, k);
					if (!src.length) continue;
					const path = search(strict, src, net, k, null, null, -1, -1, false, true);
					if (path) {
						conn = {
							path,
							kind: k,
							pad: startPad(node, path[0]),
							endVia: true
						};
						break;
					}
				}
				if (conn) commit(net, conn, false);
				else unrouted.push({
					net,
					a: [node.pads[0].x, node.pads[0].y],
					b: [node.pads[0].x, node.pads[0].y]
				});
			}
		}
	}
	log.push(`Result: ${tracks.length} tracks, ${vias.length} vias, ${unrouted.length} unrouted, ${((Date.now() - t0) / 1e3).toFixed(1)} s`);
	return {
		tracks,
		vias,
		unrouted,
		pourNet,
		log
	};
}
function simplify(pts) {
	if (pts.length <= 2) return pts;
	const out = [pts[0]];
	for (let i = 1; i < pts.length - 1; i++) {
		const a = out[out.length - 1], b = pts[i], c = pts[i + 1];
		const cross = (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]);
		if (Math.abs(cross) > 1e-9) out.push(b);
	}
	out.push(pts[pts.length - 1]);
	return out.map(([x, y]) => [Math.round(x * 1e4) / 1e4, Math.round(y * 1e4) / 1e4]);
}
// src/drc.ts
function segSegDist(a, b, c, d) {
	if (segIntersect(a, b, c, d)) return 0;
	return Math.min(ptSeg(a, c, d), ptSeg(b, c, d), ptSeg(c, a, b), ptSeg(d, a, b));
}
function ptSeg(p, a, b) {
	const vx = b[0] - a[0], vy = b[1] - a[1];
	const l2 = vx * vx + vy * vy;
	let t = l2 ? ((p[0] - a[0]) * vx + (p[1] - a[1]) * vy) / l2 : 0;
	t = Math.max(0, Math.min(1, t));
	return Math.hypot(p[0] - a[0] - t * vx, p[1] - a[1] - t * vy);
}
function segIntersect(a, b, c, d) {
	const o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]));
	const o1 = o(a, b, c), o2 = o(a, b, d), o3 = o(c, d, a), o4 = o(c, d, b);
	return o1 !== o2 && o3 !== o4 && o1 !== 0 && o2 !== 0 && o3 !== 0 && o4 !== 0;
}
function rectSegDist(r, a, b) {
	const inside = (p) => p[0] >= r[0] && p[0] <= r[2] && p[1] >= r[1] && p[1] <= r[3];
	if (inside(a) || inside(b)) return 0;
	const cs = [
		[r[0], r[1]],
		[r[2], r[1]],
		[r[2], r[3]],
		[r[0], r[3]]
	];
	let d = Infinity;
	for (let i = 0; i < 4; i++) d = Math.min(d, segSegDist(a, b, cs[i], cs[(i + 1) % 4]));
	return d;
}
function dist(p, q) {
	if ("rect" in p && "rect" in q) {
		const dx = Math.max(p.rect[0] - q.rect[2], q.rect[0] - p.rect[2], 0);
		const dy = Math.max(p.rect[1] - q.rect[3], q.rect[1] - p.rect[3], 0);
		return Math.hypot(dx, dy);
	}
	if ("rect" in p) return dist(q, p);
	if ("rect" in q) return rectSegDist(q.rect, [p.ax, p.ay], [p.bx, p.by]) - p.r;
	return segSegDist([p.ax, p.ay], [p.bx, p.by], [q.ax, q.ay], [q.bx, q.by]) - p.r - q.r;
}
function collectObjs(board) {
	const objs = [];
	const add = (net, layer, cap, what) => {
		const box = "rect" in cap ? cap.rect : [
			Math.min(cap.ax, cap.bx) - cap.r,
			Math.min(cap.ay, cap.by) - cap.r,
			Math.max(cap.ax, cap.bx) + cap.r,
			Math.max(cap.ay, cap.by) + cap.r
		];
		objs.push({
			net,
			layer,
			cap,
			what,
			box
		});
	};
	for (const p of board.pads) {
		if (p.type === "npth") {
			for (let L = 0; L < board.layers; L++) add(-100 - p.id, L, {
				ax: p.x,
				ay: p.y,
				bx: p.x,
				by: p.y,
				r: (p.drill ?? p.w) / 2
			}, `hole ${p.ref}`);
			continue;
		}
		const sh = padShape(p);
		const cap = sh.t === "rect" ? { rect: [
			sh.x0,
			sh.y0,
			sh.x1,
			sh.y1
		] } : sh.t === "circle" ? {
			ax: sh.x,
			ay: sh.y,
			bx: sh.x,
			by: sh.y,
			r: sh.r
		} : sh;
		const net = p.net >= 0 ? p.net : -1e3 - p.id;
		if (p.type === "tht") for (let L = 0; L < board.layers; L++) add(net, L, cap, `pad ${p.ref}.${p.pin}`);
		else if (p.top) add(net, 0, cap, `pad ${p.ref}.${p.pin}`);
	}
	for (const t of board.tracks) for (let i = 0; i + 1 < t.pts.length; i++) add(t.net, t.layer, {
		ax: t.pts[i][0],
		ay: t.pts[i][1],
		bx: t.pts[i + 1][0],
		by: t.pts[i + 1][1],
		r: t.width / 2
	}, `track ${board.nets[t.net]?.name}`);
	for (const v of board.vias) for (let L = 0; L < board.layers; L++) add(v.net, L, {
		ax: v.x,
		ay: v.y,
		bx: v.x,
		by: v.y,
		r: v.d / 2
	}, `via ${board.nets[v.net]?.name}`);
	return objs;
}
/**
* Layout-vs-schematic: rebuild connectivity purely from copper geometry (pads, tracks, vias, pour)
* and compare it with the intended netlist. Reports shorts and opens the router may have produced.
*/
function runLvs(board) {
	const issues = [];
	const tol = .004;
	const objs = collectObjs(board).filter((o) => o.net > -100);
	const parent = objs.map((_, i) => i);
	const find = (i) => parent[i] === i ? i : parent[i] = find(parent[i]);
	const union = (a, b) => {
		parent[find(a)] = find(b);
	};
	const cell = 2;
	const grid = /* @__PURE__ */ new Map();
	objs.forEach((o, i) => {
		for (let gx = Math.floor(o.box[0] / cell); gx <= Math.floor(o.box[2] / cell); gx++) for (let gy = Math.floor(o.box[1] / cell); gy <= Math.floor(o.box[3] / cell); gy++) {
			const k = `${gx},${gy}`;
			const a = grid.get(k);
			if (a) a.push(i);
			else grid.set(k, [i]);
		}
	});
	for (const idxs of grid.values()) for (let a = 0; a < idxs.length; a++) for (let b = a + 1; b < idxs.length; b++) {
		const A = objs[idxs[a]], B = objs[idxs[b]];
		if (A.layer !== B.layer || find(idxs[a]) === find(idxs[b])) continue;
		if (dist(A.cap, B.cap) <= tol) union(idxs[a], idxs[b]);
	}
	const byPad = /* @__PURE__ */ new Map();
	objs.forEach((o, i) => {
		const key = o.what.startsWith("via") ? `via${o.cap.ax},${o.cap.ay}` : o.what.startsWith("pad") ? `${o.what}@${o.box[0].toFixed(3)},${o.box[1].toFixed(3)}` : "";
		if (!key) return;
		const a = byPad.get(key) ?? [];
		a.push(i);
		byPad.set(key, a);
	});
	for (const a of byPad.values()) for (let i = 1; i < a.length; i++) union(a[0], a[i]);
	if (board.pourNet >= 0) {
		const gnd = objs.map((o, i) => [o, i]).filter(([o]) => o.net === board.pourNet && o.layer === board.layers - 1);
		for (let i = 1; i < gnd.length; i++) union(gnd[0][1], gnd[i][1]);
	}
	for (const pl of board.planes) {
		const on = objs.map((o, i) => [o, i]).filter(([o]) => o.net === pl.net && o.layer === pl.layer);
		for (let i = 1; i < on.length; i++) union(on[0][1], on[i][1]);
	}
	const clusters = /* @__PURE__ */ new Map();
	objs.forEach((o, i) => {
		const r = find(i);
		const s2 = clusters.get(r) ?? /* @__PURE__ */ new Set();
		s2.add(o.net);
		clusters.set(r, s2);
	});
	const netClusters = /* @__PURE__ */ new Map();
	for (const [r, nets] of clusters) {
		const real = [...nets].filter((n) => n >= 0);
		if (real.length > 1) issues.push({
			kind: "lvs",
			msg: `Short circuit: nets ${real.map((n) => board.nets[n]?.name).join(" + ")} are connected by copper`
		});
		for (const n of real) netClusters.set(n, (netClusters.get(n) ?? 0) + (nets.size ? 1 : 0));
	}
	const bridged = /* @__PURE__ */ new Map();
	for (const c of board.comps) if (c.fp.bridgedPins) bridged.set(c.ref, c.fp.bridgedPins);
	for (let n = 0; n < board.nets.length; n++) {
		const roots = /* @__PURE__ */ new Set();
		const bridgeKey = /* @__PURE__ */ new Map();
		objs.forEach((o, i) => {
			if (o.net !== n || !o.what.startsWith("pad")) return;
			const m = o.what.match(/^pad (.+?)\.(.+)$/);
			const r = find(i);
			if (m && bridged.get(m[1])?.includes(m[2])) {
				const k = `${m[1]}.${m[2]}`;
				const prev = bridgeKey.get(k);
				if (prev !== void 0) {
					parent[find(r)] = find(prev);
					return;
				}
				bridgeKey.set(k, r);
			}
			roots.add(find(i));
		});
		const uniq = new Set([...roots].map((r) => find(r)));
		if (uniq.size > 1) {
			const p = board.pads.find((q) => q.net === n);
			const groups = /* @__PURE__ */ new Map();
			objs.forEach((o, i) => {
				if (o.net === n && o.what.startsWith("pad")) {
					const r = find(i);
					const a = groups.get(r) ?? [];
					if (!a.includes(o.what.slice(4))) a.push(o.what.slice(4));
					groups.set(r, a);
				}
			});
			issues.push({
				kind: "lvs",
				msg: `Open circuit: net ${board.nets[n].name} is split into ${uniq.size} islands: ${[...groups.values()].map((g) => `[${g.join(" ")}]`).join(" | ")}`,
				x: p?.x,
				y: p?.y
			});
		}
	}
	return issues;
}
function runDrc(board) {
	const s = board.settings;
	const issues = [];
	const objs = collectObjs(board);
	const cell = 2;
	const grid = /* @__PURE__ */ new Map();
	objs.forEach((o, i) => {
		for (let gx = Math.floor(o.box[0] / cell); gx <= Math.floor(o.box[2] / cell); gx++) for (let gy = Math.floor(o.box[1] / cell); gy <= Math.floor(o.box[3] / cell); gy++) {
			const k = `${gx},${gy}`;
			const a = grid.get(k);
			if (a) a.push(i);
			else grid.set(k, [i]);
		}
	});
	const checked = /* @__PURE__ */ new Set();
	const tol = .005;
	let count = 0;
	for (const idxs of grid.values()) for (let a = 0; a < idxs.length; a++) for (let b = a + 1; b < idxs.length; b++) {
		const A = objs[idxs[a]], B = objs[idxs[b]];
		if (A.layer !== B.layer || A.net === B.net) continue;
		if (A.what.startsWith("pad") && B.what.startsWith("pad")) continue;
		const key = idxs[a] < idxs[b] ? `${idxs[a]}:${idxs[b]}` : `${idxs[b]}:${idxs[a]}`;
		if (checked.has(key)) continue;
		checked.add(key);
		const d = dist(A.cap, B.cap);
		if (d < s.clearance - tol) {
			count++;
			if (count <= 50) {
				const x = (Math.max(A.box[0], B.box[0]) + Math.min(A.box[2], B.box[2])) / 2;
				const y = (Math.max(A.box[1], B.box[1]) + Math.min(A.box[3], B.box[3])) / 2;
				issues.push({
					kind: "clearance",
					msg: `${A.what} ↔ ${B.what} on ${layerName(A.layer, board.layers)}: ${Math.max(0, d).toFixed(3)} mm < ${s.clearance} mm`,
					x,
					y
				});
			}
		}
	}
	if (count > 50) issues.push({
		kind: "clearance",
		msg: `…and ${count - 50} more clearance violations`
	});
	for (const t of board.tracks) for (const [x, y] of t.pts) if (boardSdf(board.width, board.height, board.cornerRadius, x, y) > -(t.width / 2 + Math.min(.3, s.edgeClearance) - .01)) {
		issues.push({
			kind: "edge",
			msg: `Track ${board.nets[t.net]?.name} too close to board edge`,
			x,
			y
		});
		break;
	}
	const rects = board.comps.filter((c) => c.fp.body.kind !== "hole").map((c) => ({
		c,
		r: courtyardRect(c.fp, c.x, c.y, c.rot)
	}));
	for (let i = 0; i < rects.length; i++) {
		const a = rects[i];
		if (a.r.x0 < -.01 || a.r.y0 < -.01 || a.r.x1 > board.width + .01 || a.r.y1 > board.height + .01) {
			if (!a.c.fp.edge) issues.push({
				kind: "courtyard",
				msg: `${a.c.ref} extends past the board edge`,
				x: a.c.x,
				y: a.c.y
			});
		}
		for (let j = i + 1; j < rects.length; j++) {
			const b = rects[j];
			if (a.r.x0 < b.r.x1 - .05 && b.r.x0 < a.r.x1 - .05 && a.r.y0 < b.r.y1 - .05 && b.r.y0 < a.r.y1 - .05) issues.push({
				kind: "courtyard",
				msg: `${a.c.ref} overlaps ${b.c.ref} (courtyards)`,
				x: (a.c.x + b.c.x) / 2,
				y: (a.c.y + b.c.y) / 2
			});
		}
	}
	issues.push(...runLvs(board));
	for (const u of board.unrouted) issues.push({
		kind: "unrouted",
		msg: `Unrouted: ${board.nets[u.net]?.name} near (${u.a[0].toFixed(1)}, ${u.a[1].toFixed(1)})`,
		x: u.a[0],
		y: u.a[1]
	});
	for (const w of board.warnings) issues.push({
		kind: "warning",
		msg: w
	});
	return issues;
}
// src/erc.ts
const isIc = (fpId, kind) => kind === "ic" || kind === "qfp" || kind === "module" || kind === "dip" || kind === "qfn" || kind === "sot" && /^U/.test(fpId) || /SOIC|TSSOP|SSOP|MSOP|LQFP|QFN|DFN|DIP|ESP32|ESP-12|WS2812|Pico/.test(fpId);
function runErc(design) {
	const issues = [];
	const prep = prepare(design);
	for (const w of prep.warnings) issues.push({
		severity: /unknown footprint|has no pin|bad pin|unknown component/.test(w) ? "error" : "warn",
		msg: w
	});
	const fpOf = new Map(prep.comps.map((c) => [c.comp.ref, c.fp]));
	const netOf = (ref, pin) => {
		const fp = fpOf.get(ref);
		const id = fp ? resolvePin(fp, pin) ?? pin : pin;
		return prep.pinNet.get(`${ref}.${id}`);
	};
	const gnd = prep.nets.findIndex((n) => n.isGround);
	if (gnd < 0) issues.push({
		severity: "error",
		msg: "No ground net (name it \"GND\")."
	});
	const compNets = /* @__PURE__ */ new Map();
	for (const [k, n] of prep.pinNet) {
		const ref = k.slice(0, k.indexOf("."));
		const set = compNets.get(ref) ?? /* @__PURE__ */ new Set();
		set.add(n);
		compNets.set(ref, set);
	}
	const caps = prep.comps.filter((c) => /^C/.test(c.comp.ref) && c.fp.pinCount === 2);
	const capsOnNet = (n) => caps.filter((c) => {
		const a = netOf(c.comp.ref, "1"), b = netOf(c.comp.ref, "2");
		return a === n && b === gnd || b === n && a === gnd;
	}).length;
	for (const { comp, fp } of prep.comps) {
		const kind = fp.body.kind;
		if (kind === "hole") continue;
		const ids = [...new Set(fp.pads.filter((p) => p.type !== "npth").map((p) => p.pin))];
		if (ids.filter((id) => netOf(comp.ref, id) !== void 0).length === 0) {
			issues.push({
				severity: "error",
				msg: `${comp.ref} (${fp.id}) is not connected to anything.`,
				ref: comp.ref
			});
			continue;
		}
		if (fp.pinCount <= 3 && !fp.pads.some((p) => p.pin === "SHIELD")) {
			const missing = ids.filter((id) => netOf(comp.ref, id) === void 0);
			if (missing.length) issues.push({
				severity: "error",
				msg: `${comp.ref} has unconnected pin(s): ${missing.join(", ")}.`,
				ref: comp.ref
			});
		}
		if (isIc(fp.id, kind) && gnd >= 0) {
			const nets = [...compNets.get(comp.ref) ?? []].filter((n) => prep.nets[n].isPower);
			for (const n of nets) if (capsOnNet(n) === 0) issues.push({
				severity: "warn",
				msg: `${comp.ref} is powered from ${prep.nets[n].name} but no capacitor connects that net to GND (add 100nF decoupling).`,
				ref: comp.ref,
				fixable: true
			});
			if (nets.length === 0) issues.push({
				severity: "warn",
				msg: `${comp.ref} has no recognisable power net (VCC/3V3/5V/VBUS...).`,
				ref: comp.ref
			});
		}
		if (/^LED_/.test(fp.id)) {
			const a = netOf(comp.ref, "A");
			const hasR = a !== void 0 && prep.comps.some((c) => /^R/.test(c.comp.ref) && (netOf(c.comp.ref, "1") === a || netOf(c.comp.ref, "2") === a));
			const k = netOf(comp.ref, "K");
			const hasRk = k !== void 0 && prep.comps.some((c) => /^R/.test(c.comp.ref) && (netOf(c.comp.ref, "1") === k || netOf(c.comp.ref, "2") === k));
			if (!hasR && !hasRk) issues.push({
				severity: "error",
				msg: `${comp.ref} (LED) has no series resistor on either side - it will burn out.`,
				ref: comp.ref
			});
		}
		if (fp.id === "USB_C_16P") {
			for (const cc of ["CC1", "CC2"]) {
				const n = netOf(comp.ref, cc);
				if (!(n !== void 0 && prep.comps.some((c) => /^R/.test(c.comp.ref) && (netOf(c.comp.ref, "1") === n && netOf(c.comp.ref, "2") === gnd || netOf(c.comp.ref, "2") === n && netOf(c.comp.ref, "1") === gnd)))) issues.push({
					severity: "error",
					msg: `${comp.ref}.${cc} needs a 5.1k resistor to GND, otherwise USB-C hosts supply no power.`,
					ref: comp.ref
				});
			}
			if (netOf(comp.ref, "GND") === void 0) issues.push({
				severity: "error",
				msg: `${comp.ref} GND pin is not connected.`,
				ref: comp.ref
			});
		}
	}
	const pinCount = /* @__PURE__ */ new Map();
	for (const n of prep.pinNet.values()) pinCount.set(n, (pinCount.get(n) ?? 0) + 1);
	prep.nets.forEach((n, i) => {
		if ((pinCount.get(i) ?? 0) < 2) issues.push({
			severity: "warn",
			msg: `Net ${n.name} has a single pin (floating).`
		});
	});
	for (const n of prep.nets) if (n.isGround && n.isPower) issues.push({
		severity: "error",
		msg: `Net ${n.name} is both ground and power.`
	});
	return issues;
}
// node_modules/process-nextick-args/index.js
var require_process_nextick_args = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	if (typeof process === "undefined" || !process.version || process.version.indexOf("v0.") === 0 || process.version.indexOf("v1.") === 0 && process.version.indexOf("v1.8.") !== 0) module.exports = { nextTick };
	else module.exports = process;
	function nextTick(fn, arg1, arg2, arg3) {
		if (typeof fn !== "function") throw new TypeError("\"callback\" argument must be a function");
		var len = arguments.length;
		var args, i;
		switch (len) {
			case 0:
			case 1: return process.nextTick(fn);
			case 2: return process.nextTick(function afterTickOne() {
				fn.call(null, arg1);
			});
			case 3: return process.nextTick(function afterTickTwo() {
				fn.call(null, arg1, arg2);
			});
			case 4: return process.nextTick(function afterTickThree() {
				fn.call(null, arg1, arg2, arg3);
			});
			default:
				args = new Array(len - 1);
				i = 0;
				while (i < args.length) args[i++] = arguments[i];
				return process.nextTick(function afterTick() {
					fn.apply(null, args);
				});
		}
	}
}));
// node_modules/isarray/index.js
var require_isarray = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var toString = {}.toString;
	module.exports = Array.isArray || function(arr) {
		return toString.call(arr) == "[object Array]";
	};
}));
// node_modules/readable-stream/lib/internal/streams/stream.js
var require_stream = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = __require("stream");
}));
// node_modules/safe-buffer/index.js
var require_safe_buffer = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var buffer = __require("buffer");
	var Buffer = buffer.Buffer;
	function copyProps(src, dst) {
		for (var key in src) dst[key] = src[key];
	}
	if (Buffer.from && Buffer.alloc && Buffer.allocUnsafe && Buffer.allocUnsafeSlow) module.exports = buffer;
	else {
		copyProps(buffer, exports);
		exports.Buffer = SafeBuffer;
	}
	function SafeBuffer(arg, encodingOrOffset, length) {
		return Buffer(arg, encodingOrOffset, length);
	}
	copyProps(Buffer, SafeBuffer);
	SafeBuffer.from = function(arg, encodingOrOffset, length) {
		if (typeof arg === "number") throw new TypeError("Argument must not be a number");
		return Buffer(arg, encodingOrOffset, length);
	};
	SafeBuffer.alloc = function(size, fill, encoding) {
		if (typeof size !== "number") throw new TypeError("Argument must be a number");
		var buf = Buffer(size);
		if (fill !== void 0) {
			if (typeof encoding === "string") buf.fill(fill, encoding);
			else buf.fill(fill);
		} else buf.fill(0);
		return buf;
	};
	SafeBuffer.allocUnsafe = function(size) {
		if (typeof size !== "number") throw new TypeError("Argument must be a number");
		return Buffer(size);
	};
	SafeBuffer.allocUnsafeSlow = function(size) {
		if (typeof size !== "number") throw new TypeError("Argument must be a number");
		return buffer.SlowBuffer(size);
	};
}));
// node_modules/core-util-is/lib/util.js
var require_util = /* @__PURE__ */ __commonJSMin(((exports) => {
	function isArray(arg) {
		if (Array.isArray) return Array.isArray(arg);
		return objectToString(arg) === "[object Array]";
	}
	exports.isArray = isArray;
	function isBoolean(arg) {
		return typeof arg === "boolean";
	}
	exports.isBoolean = isBoolean;
	function isNull(arg) {
		return arg === null;
	}
	exports.isNull = isNull;
	function isNullOrUndefined(arg) {
		return arg == null;
	}
	exports.isNullOrUndefined = isNullOrUndefined;
	function isNumber(arg) {
		return typeof arg === "number";
	}
	exports.isNumber = isNumber;
	function isString(arg) {
		return typeof arg === "string";
	}
	exports.isString = isString;
	function isSymbol(arg) {
		return typeof arg === "symbol";
	}
	exports.isSymbol = isSymbol;
	function isUndefined(arg) {
		return arg === void 0;
	}
	exports.isUndefined = isUndefined;
	function isRegExp(re) {
		return objectToString(re) === "[object RegExp]";
	}
	exports.isRegExp = isRegExp;
	function isObject(arg) {
		return typeof arg === "object" && arg !== null;
	}
	exports.isObject = isObject;
	function isDate(d) {
		return objectToString(d) === "[object Date]";
	}
	exports.isDate = isDate;
	function isError(e) {
		return objectToString(e) === "[object Error]" || e instanceof Error;
	}
	exports.isError = isError;
	function isFunction(arg) {
		return typeof arg === "function";
	}
	exports.isFunction = isFunction;
	function isPrimitive(arg) {
		return arg === null || typeof arg === "boolean" || typeof arg === "number" || typeof arg === "string" || typeof arg === "symbol" || typeof arg === "undefined";
	}
	exports.isPrimitive = isPrimitive;
	exports.isBuffer = __require("buffer").Buffer.isBuffer;
	function objectToString(o) {
		return Object.prototype.toString.call(o);
	}
}));
// node_modules/inherits/inherits_browser.js
var require_inherits_browser = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	if (typeof Object.create === "function") module.exports = function inherits(ctor, superCtor) {
		if (superCtor) {
			ctor.super_ = superCtor;
			ctor.prototype = Object.create(superCtor.prototype, { constructor: {
				value: ctor,
				enumerable: false,
				writable: true,
				configurable: true
			} });
		}
	};
	else module.exports = function inherits(ctor, superCtor) {
		if (superCtor) {
			ctor.super_ = superCtor;
			var TempCtor = function() {};
			TempCtor.prototype = superCtor.prototype;
			ctor.prototype = new TempCtor();
			ctor.prototype.constructor = ctor;
		}
	};
}));
// node_modules/inherits/inherits.js
var require_inherits = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	try {
		var util = __require("util");
		/* istanbul ignore next */
		if (typeof util.inherits !== "function") throw "";
		module.exports = util.inherits;
	} catch (e) {
		/* istanbul ignore next */
		module.exports = require_inherits_browser();
	}
}));
// node_modules/readable-stream/lib/internal/streams/BufferList.js
var require_BufferList = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	function _classCallCheck(instance, Constructor) {
		if (!(instance instanceof Constructor)) throw new TypeError("Cannot call a class as a function");
	}
	var Buffer = require_safe_buffer().Buffer;
	var util = __require("util");
	function copyBuffer(src, target, offset) {
		src.copy(target, offset);
	}
	module.exports = function() {
		function BufferList() {
			_classCallCheck(this, BufferList);
			this.head = null;
			this.tail = null;
			this.length = 0;
		}
		BufferList.prototype.push = function push(v) {
			var entry = {
				data: v,
				next: null
			};
			if (this.length > 0) this.tail.next = entry;
			else this.head = entry;
			this.tail = entry;
			++this.length;
		};
		BufferList.prototype.unshift = function unshift(v) {
			var entry = {
				data: v,
				next: this.head
			};
			if (this.length === 0) this.tail = entry;
			this.head = entry;
			++this.length;
		};
		BufferList.prototype.shift = function shift() {
			if (this.length === 0) return;
			var ret = this.head.data;
			if (this.length === 1) this.head = this.tail = null;
			else this.head = this.head.next;
			--this.length;
			return ret;
		};
		BufferList.prototype.clear = function clear() {
			this.head = this.tail = null;
			this.length = 0;
		};
		BufferList.prototype.join = function join(s) {
			if (this.length === 0) return "";
			var p = this.head;
			var ret = "" + p.data;
			while (p = p.next) ret += s + p.data;
			return ret;
		};
		BufferList.prototype.concat = function concat(n) {
			if (this.length === 0) return Buffer.alloc(0);
			var ret = Buffer.allocUnsafe(n >>> 0);
			var p = this.head;
			var i = 0;
			while (p) {
				copyBuffer(p.data, ret, i);
				i += p.data.length;
				p = p.next;
			}
			return ret;
		};
		return BufferList;
	}();
	if (util && util.inspect && util.inspect.custom) module.exports.prototype[util.inspect.custom] = function() {
		var obj = util.inspect({ length: this.length });
		return this.constructor.name + " " + obj;
	};
}));
// node_modules/readable-stream/lib/internal/streams/destroy.js
var require_destroy = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var pna = require_process_nextick_args();
	function destroy(err, cb) {
		var _this = this;
		var readableDestroyed = this._readableState && this._readableState.destroyed;
		var writableDestroyed = this._writableState && this._writableState.destroyed;
		if (readableDestroyed || writableDestroyed) {
			if (cb) cb(err);
			else if (err) {
				if (!this._writableState) pna.nextTick(emitErrorNT, this, err);
				else if (!this._writableState.errorEmitted) {
					this._writableState.errorEmitted = true;
					pna.nextTick(emitErrorNT, this, err);
				}
			}
			return this;
		}
		if (this._readableState) this._readableState.destroyed = true;
		if (this._writableState) this._writableState.destroyed = true;
		this._destroy(err || null, function(err) {
			if (!cb && err) {
				if (!_this._writableState) pna.nextTick(emitErrorNT, _this, err);
				else if (!_this._writableState.errorEmitted) {
					_this._writableState.errorEmitted = true;
					pna.nextTick(emitErrorNT, _this, err);
				}
			} else if (cb) cb(err);
		});
		return this;
	}
	function undestroy() {
		if (this._readableState) {
			this._readableState.destroyed = false;
			this._readableState.reading = false;
			this._readableState.ended = false;
			this._readableState.endEmitted = false;
		}
		if (this._writableState) {
			this._writableState.destroyed = false;
			this._writableState.ended = false;
			this._writableState.ending = false;
			this._writableState.finalCalled = false;
			this._writableState.prefinished = false;
			this._writableState.finished = false;
			this._writableState.errorEmitted = false;
		}
	}
	function emitErrorNT(self, err) {
		self.emit("error", err);
	}
	module.exports = {
		destroy,
		undestroy
	};
}));
// node_modules/util-deprecate/node.js
var require_node = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	/**
	* For Node.js, simply re-export the core `util.deprecate` function.
	*/
	module.exports = __require("util").deprecate;
}));
// node_modules/readable-stream/lib/_stream_writable.js
var require__stream_writable = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var pna = require_process_nextick_args();
	module.exports = Writable;
	function CorkedRequest(state) {
		var _this = this;
		this.next = null;
		this.entry = null;
		this.finish = function() {
			onCorkedFinish(_this, state);
		};
	}
	var asyncWrite = !process.browser && ["v0.10", "v0.9."].indexOf(process.version.slice(0, 5)) > -1 ? setImmediate : pna.nextTick;
	var Duplex;
	Writable.WritableState = WritableState;
	var util = Object.create(require_util());
	util.inherits = require_inherits();
	var internalUtil = { deprecate: require_node() };
	var Stream = require_stream();
	var Buffer = require_safe_buffer().Buffer;
	var OurUint8Array = (typeof global !== "undefined" ? global : typeof window !== "undefined" ? window : typeof self !== "undefined" ? self : {}).Uint8Array || function() {};
	function _uint8ArrayToBuffer(chunk) {
		return Buffer.from(chunk);
	}
	function _isUint8Array(obj) {
		return Buffer.isBuffer(obj) || obj instanceof OurUint8Array;
	}
	var destroyImpl = require_destroy();
	util.inherits(Writable, Stream);
	function nop() {}
	function WritableState(options, stream) {
		Duplex = Duplex || require__stream_duplex();
		options = options || {};
		var isDuplex = stream instanceof Duplex;
		this.objectMode = !!options.objectMode;
		if (isDuplex) this.objectMode = this.objectMode || !!options.writableObjectMode;
		var hwm = options.highWaterMark;
		var writableHwm = options.writableHighWaterMark;
		var defaultHwm = this.objectMode ? 16 : 16384;
		if (hwm || hwm === 0) this.highWaterMark = hwm;
		else if (isDuplex && (writableHwm || writableHwm === 0)) this.highWaterMark = writableHwm;
		else this.highWaterMark = defaultHwm;
		this.highWaterMark = Math.floor(this.highWaterMark);
		this.finalCalled = false;
		this.needDrain = false;
		this.ending = false;
		this.ended = false;
		this.finished = false;
		this.destroyed = false;
		var noDecode = options.decodeStrings === false;
		this.decodeStrings = !noDecode;
		this.defaultEncoding = options.defaultEncoding || "utf8";
		this.length = 0;
		this.writing = false;
		this.corked = 0;
		this.sync = true;
		this.bufferProcessing = false;
		this.onwrite = function(er) {
			onwrite(stream, er);
		};
		this.writecb = null;
		this.writelen = 0;
		this.bufferedRequest = null;
		this.lastBufferedRequest = null;
		this.pendingcb = 0;
		this.prefinished = false;
		this.errorEmitted = false;
		this.bufferedRequestCount = 0;
		this.corkedRequestsFree = new CorkedRequest(this);
	}
	WritableState.prototype.getBuffer = function getBuffer() {
		var current = this.bufferedRequest;
		var out = [];
		while (current) {
			out.push(current);
			current = current.next;
		}
		return out;
	};
	(function() {
		try {
			Object.defineProperty(WritableState.prototype, "buffer", { get: internalUtil.deprecate(function() {
				return this.getBuffer();
			}, "_writableState.buffer is deprecated. Use _writableState.getBuffer instead.", "DEP0003") });
		} catch (_) {}
	})();
	var realHasInstance;
	if (typeof Symbol === "function" && Symbol.hasInstance && typeof Function.prototype[Symbol.hasInstance] === "function") {
		realHasInstance = Function.prototype[Symbol.hasInstance];
		Object.defineProperty(Writable, Symbol.hasInstance, { value: function(object) {
			if (realHasInstance.call(this, object)) return true;
			if (this !== Writable) return false;
			return object && object._writableState instanceof WritableState;
		} });
	} else realHasInstance = function(object) {
		return object instanceof this;
	};
	function Writable(options) {
		Duplex = Duplex || require__stream_duplex();
		if (!realHasInstance.call(Writable, this) && !(this instanceof Duplex)) return new Writable(options);
		this._writableState = new WritableState(options, this);
		this.writable = true;
		if (options) {
			if (typeof options.write === "function") this._write = options.write;
			if (typeof options.writev === "function") this._writev = options.writev;
			if (typeof options.destroy === "function") this._destroy = options.destroy;
			if (typeof options.final === "function") this._final = options.final;
		}
		Stream.call(this);
	}
	Writable.prototype.pipe = function() {
		this.emit("error", /* @__PURE__ */ new Error("Cannot pipe, not readable"));
	};
	function writeAfterEnd(stream, cb) {
		var er = /* @__PURE__ */ new Error("write after end");
		stream.emit("error", er);
		pna.nextTick(cb, er);
	}
	function validChunk(stream, state, chunk, cb) {
		var valid = true;
		var er = false;
		if (chunk === null) er = /* @__PURE__ */ new TypeError("May not write null values to stream");
		else if (typeof chunk !== "string" && chunk !== void 0 && !state.objectMode) er = /* @__PURE__ */ new TypeError("Invalid non-string/buffer chunk");
		if (er) {
			stream.emit("error", er);
			pna.nextTick(cb, er);
			valid = false;
		}
		return valid;
	}
	Writable.prototype.write = function(chunk, encoding, cb) {
		var state = this._writableState;
		var ret = false;
		var isBuf = !state.objectMode && _isUint8Array(chunk);
		if (isBuf && !Buffer.isBuffer(chunk)) chunk = _uint8ArrayToBuffer(chunk);
		if (typeof encoding === "function") {
			cb = encoding;
			encoding = null;
		}
		if (isBuf) encoding = "buffer";
		else if (!encoding) encoding = state.defaultEncoding;
		if (typeof cb !== "function") cb = nop;
		if (state.ended) writeAfterEnd(this, cb);
		else if (isBuf || validChunk(this, state, chunk, cb)) {
			state.pendingcb++;
			ret = writeOrBuffer(this, state, isBuf, chunk, encoding, cb);
		}
		return ret;
	};
	Writable.prototype.cork = function() {
		var state = this._writableState;
		state.corked++;
	};
	Writable.prototype.uncork = function() {
		var state = this._writableState;
		if (state.corked) {
			state.corked--;
			if (!state.writing && !state.corked && !state.bufferProcessing && state.bufferedRequest) clearBuffer(this, state);
		}
	};
	Writable.prototype.setDefaultEncoding = function setDefaultEncoding(encoding) {
		if (typeof encoding === "string") encoding = encoding.toLowerCase();
		if (!([
			"hex",
			"utf8",
			"utf-8",
			"ascii",
			"binary",
			"base64",
			"ucs2",
			"ucs-2",
			"utf16le",
			"utf-16le",
			"raw"
		].indexOf((encoding + "").toLowerCase()) > -1)) throw new TypeError("Unknown encoding: " + encoding);
		this._writableState.defaultEncoding = encoding;
		return this;
	};
	function decodeChunk(state, chunk, encoding) {
		if (!state.objectMode && state.decodeStrings !== false && typeof chunk === "string") chunk = Buffer.from(chunk, encoding);
		return chunk;
	}
	Object.defineProperty(Writable.prototype, "writableHighWaterMark", {
		enumerable: false,
		get: function() {
			return this._writableState.highWaterMark;
		}
	});
	function writeOrBuffer(stream, state, isBuf, chunk, encoding, cb) {
		if (!isBuf) {
			var newChunk = decodeChunk(state, chunk, encoding);
			if (chunk !== newChunk) {
				isBuf = true;
				encoding = "buffer";
				chunk = newChunk;
			}
		}
		var len = state.objectMode ? 1 : chunk.length;
		state.length += len;
		var ret = state.length < state.highWaterMark;
		if (!ret) state.needDrain = true;
		if (state.writing || state.corked) {
			var last = state.lastBufferedRequest;
			state.lastBufferedRequest = {
				chunk,
				encoding,
				isBuf,
				callback: cb,
				next: null
			};
			if (last) last.next = state.lastBufferedRequest;
			else state.bufferedRequest = state.lastBufferedRequest;
			state.bufferedRequestCount += 1;
		} else doWrite(stream, state, false, len, chunk, encoding, cb);
		return ret;
	}
	function doWrite(stream, state, writev, len, chunk, encoding, cb) {
		state.writelen = len;
		state.writecb = cb;
		state.writing = true;
		state.sync = true;
		if (writev) stream._writev(chunk, state.onwrite);
		else stream._write(chunk, encoding, state.onwrite);
		state.sync = false;
	}
	function onwriteError(stream, state, sync, er, cb) {
		--state.pendingcb;
		if (sync) {
			pna.nextTick(cb, er);
			pna.nextTick(finishMaybe, stream, state);
			stream._writableState.errorEmitted = true;
			stream.emit("error", er);
		} else {
			cb(er);
			stream._writableState.errorEmitted = true;
			stream.emit("error", er);
			finishMaybe(stream, state);
		}
	}
	function onwriteStateUpdate(state) {
		state.writing = false;
		state.writecb = null;
		state.length -= state.writelen;
		state.writelen = 0;
	}
	function onwrite(stream, er) {
		var state = stream._writableState;
		var sync = state.sync;
		var cb = state.writecb;
		onwriteStateUpdate(state);
		if (er) onwriteError(stream, state, sync, er, cb);
		else {
			var finished = needFinish(state);
			if (!finished && !state.corked && !state.bufferProcessing && state.bufferedRequest) clearBuffer(stream, state);
			if (sync) asyncWrite(afterWrite, stream, state, finished, cb);
			else afterWrite(stream, state, finished, cb);
		}
	}
	function afterWrite(stream, state, finished, cb) {
		if (!finished) onwriteDrain(stream, state);
		state.pendingcb--;
		cb();
		finishMaybe(stream, state);
	}
	function onwriteDrain(stream, state) {
		if (state.length === 0 && state.needDrain) {
			state.needDrain = false;
			stream.emit("drain");
		}
	}
	function clearBuffer(stream, state) {
		state.bufferProcessing = true;
		var entry = state.bufferedRequest;
		if (stream._writev && entry && entry.next) {
			var l = state.bufferedRequestCount;
			var buffer = new Array(l);
			var holder = state.corkedRequestsFree;
			holder.entry = entry;
			var count = 0;
			var allBuffers = true;
			while (entry) {
				buffer[count] = entry;
				if (!entry.isBuf) allBuffers = false;
				entry = entry.next;
				count += 1;
			}
			buffer.allBuffers = allBuffers;
			doWrite(stream, state, true, state.length, buffer, "", holder.finish);
			state.pendingcb++;
			state.lastBufferedRequest = null;
			if (holder.next) {
				state.corkedRequestsFree = holder.next;
				holder.next = null;
			} else state.corkedRequestsFree = new CorkedRequest(state);
			state.bufferedRequestCount = 0;
		} else {
			while (entry) {
				var chunk = entry.chunk;
				var encoding = entry.encoding;
				var cb = entry.callback;
				doWrite(stream, state, false, state.objectMode ? 1 : chunk.length, chunk, encoding, cb);
				entry = entry.next;
				state.bufferedRequestCount--;
				if (state.writing) break;
			}
			if (entry === null) state.lastBufferedRequest = null;
		}
		state.bufferedRequest = entry;
		state.bufferProcessing = false;
	}
	Writable.prototype._write = function(chunk, encoding, cb) {
		cb(/* @__PURE__ */ new Error("_write() is not implemented"));
	};
	Writable.prototype._writev = null;
	Writable.prototype.end = function(chunk, encoding, cb) {
		var state = this._writableState;
		if (typeof chunk === "function") {
			cb = chunk;
			chunk = null;
			encoding = null;
		} else if (typeof encoding === "function") {
			cb = encoding;
			encoding = null;
		}
		if (chunk !== null && chunk !== void 0) this.write(chunk, encoding);
		if (state.corked) {
			state.corked = 1;
			this.uncork();
		}
		if (!state.ending) endWritable(this, state, cb);
	};
	function needFinish(state) {
		return state.ending && state.length === 0 && state.bufferedRequest === null && !state.finished && !state.writing;
	}
	function callFinal(stream, state) {
		stream._final(function(err) {
			state.pendingcb--;
			if (err) stream.emit("error", err);
			state.prefinished = true;
			stream.emit("prefinish");
			finishMaybe(stream, state);
		});
	}
	function prefinish(stream, state) {
		if (!state.prefinished && !state.finalCalled) {
			if (typeof stream._final === "function") {
				state.pendingcb++;
				state.finalCalled = true;
				pna.nextTick(callFinal, stream, state);
			} else {
				state.prefinished = true;
				stream.emit("prefinish");
			}
		}
	}
	function finishMaybe(stream, state) {
		var need = needFinish(state);
		if (need) {
			prefinish(stream, state);
			if (state.pendingcb === 0) {
				state.finished = true;
				stream.emit("finish");
			}
		}
		return need;
	}
	function endWritable(stream, state, cb) {
		state.ending = true;
		finishMaybe(stream, state);
		if (cb) {
			if (state.finished) pna.nextTick(cb);
			else stream.once("finish", cb);
		}
		state.ended = true;
		stream.writable = false;
	}
	function onCorkedFinish(corkReq, state, err) {
		var entry = corkReq.entry;
		corkReq.entry = null;
		while (entry) {
			var cb = entry.callback;
			state.pendingcb--;
			cb(err);
			entry = entry.next;
		}
		state.corkedRequestsFree.next = corkReq;
	}
	Object.defineProperty(Writable.prototype, "destroyed", {
		get: function() {
			if (this._writableState === void 0) return false;
			return this._writableState.destroyed;
		},
		set: function(value) {
			if (!this._writableState) return;
			this._writableState.destroyed = value;
		}
	});
	Writable.prototype.destroy = destroyImpl.destroy;
	Writable.prototype._undestroy = destroyImpl.undestroy;
	Writable.prototype._destroy = function(err, cb) {
		this.end();
		cb(err);
	};
}));
// node_modules/readable-stream/lib/_stream_duplex.js
var require__stream_duplex = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var pna = require_process_nextick_args();
	var objectKeys = Object.keys || function(obj) {
		var keys = [];
		for (var key in obj) keys.push(key);
		return keys;
	};
	module.exports = Duplex;
	var util = Object.create(require_util());
	util.inherits = require_inherits();
	var Readable = require__stream_readable();
	var Writable = require__stream_writable();
	util.inherits(Duplex, Readable);
	var keys = objectKeys(Writable.prototype);
	for (var v = 0; v < keys.length; v++) {
		var method = keys[v];
		if (!Duplex.prototype[method]) Duplex.prototype[method] = Writable.prototype[method];
	}
	function Duplex(options) {
		if (!(this instanceof Duplex)) return new Duplex(options);
		Readable.call(this, options);
		Writable.call(this, options);
		if (options && options.readable === false) this.readable = false;
		if (options && options.writable === false) this.writable = false;
		this.allowHalfOpen = true;
		if (options && options.allowHalfOpen === false) this.allowHalfOpen = false;
		this.once("end", onend);
	}
	Object.defineProperty(Duplex.prototype, "writableHighWaterMark", {
		enumerable: false,
		get: function() {
			return this._writableState.highWaterMark;
		}
	});
	function onend() {
		if (this.allowHalfOpen || this._writableState.ended) return;
		pna.nextTick(onEndNT, this);
	}
	function onEndNT(self) {
		self.end();
	}
	Object.defineProperty(Duplex.prototype, "destroyed", {
		get: function() {
			if (this._readableState === void 0 || this._writableState === void 0) return false;
			return this._readableState.destroyed && this._writableState.destroyed;
		},
		set: function(value) {
			if (this._readableState === void 0 || this._writableState === void 0) return;
			this._readableState.destroyed = value;
			this._writableState.destroyed = value;
		}
	});
	Duplex.prototype._destroy = function(err, cb) {
		this.push(null);
		this.end();
		pna.nextTick(cb, err);
	};
}));
// node_modules/string_decoder/lib/string_decoder.js
var require_string_decoder = /* @__PURE__ */ __commonJSMin(((exports) => {
	var Buffer = require_safe_buffer().Buffer;
	var isEncoding = Buffer.isEncoding || function(encoding) {
		encoding = "" + encoding;
		switch (encoding && encoding.toLowerCase()) {
			case "hex":
			case "utf8":
			case "utf-8":
			case "ascii":
			case "binary":
			case "base64":
			case "ucs2":
			case "ucs-2":
			case "utf16le":
			case "utf-16le":
			case "raw": return true;
			default: return false;
		}
	};
	function _normalizeEncoding(enc) {
		if (!enc) return "utf8";
		var retried;
		while (true) switch (enc) {
			case "utf8":
			case "utf-8": return "utf8";
			case "ucs2":
			case "ucs-2":
			case "utf16le":
			case "utf-16le": return "utf16le";
			case "latin1":
			case "binary": return "latin1";
			case "base64":
			case "ascii":
			case "hex": return enc;
			default:
				if (retried) return;
				enc = ("" + enc).toLowerCase();
				retried = true;
		}
	}
	function normalizeEncoding(enc) {
		var nenc = _normalizeEncoding(enc);
		if (typeof nenc !== "string" && (Buffer.isEncoding === isEncoding || !isEncoding(enc))) throw new Error("Unknown encoding: " + enc);
		return nenc || enc;
	}
	exports.StringDecoder = StringDecoder;
	function StringDecoder(encoding) {
		this.encoding = normalizeEncoding(encoding);
		var nb;
		switch (this.encoding) {
			case "utf16le":
				this.text = utf16Text;
				this.end = utf16End;
				nb = 4;
				break;
			case "utf8":
				this.fillLast = utf8FillLast;
				nb = 4;
				break;
			case "base64":
				this.text = base64Text;
				this.end = base64End;
				nb = 3;
				break;
			default:
				this.write = simpleWrite;
				this.end = simpleEnd;
				return;
		}
		this.lastNeed = 0;
		this.lastTotal = 0;
		this.lastChar = Buffer.allocUnsafe(nb);
	}
	StringDecoder.prototype.write = function(buf) {
		if (buf.length === 0) return "";
		var r;
		var i;
		if (this.lastNeed) {
			r = this.fillLast(buf);
			if (r === void 0) return "";
			i = this.lastNeed;
			this.lastNeed = 0;
		} else i = 0;
		if (i < buf.length) return r ? r + this.text(buf, i) : this.text(buf, i);
		return r || "";
	};
	StringDecoder.prototype.end = utf8End;
	StringDecoder.prototype.text = utf8Text;
	StringDecoder.prototype.fillLast = function(buf) {
		if (this.lastNeed <= buf.length) {
			buf.copy(this.lastChar, this.lastTotal - this.lastNeed, 0, this.lastNeed);
			return this.lastChar.toString(this.encoding, 0, this.lastTotal);
		}
		buf.copy(this.lastChar, this.lastTotal - this.lastNeed, 0, buf.length);
		this.lastNeed -= buf.length;
	};
	function utf8CheckByte(byte) {
		if (byte <= 127) return 0;
		else if (byte >> 5 === 6) return 2;
		else if (byte >> 4 === 14) return 3;
		else if (byte >> 3 === 30) return 4;
		return byte >> 6 === 2 ? -1 : -2;
	}
	function utf8CheckIncomplete(self, buf, i) {
		var j = buf.length - 1;
		if (j < i) return 0;
		var nb = utf8CheckByte(buf[j]);
		if (nb >= 0) {
			if (nb > 0) self.lastNeed = nb - 1;
			return nb;
		}
		if (--j < i || nb === -2) return 0;
		nb = utf8CheckByte(buf[j]);
		if (nb >= 0) {
			if (nb > 0) self.lastNeed = nb - 2;
			return nb;
		}
		if (--j < i || nb === -2) return 0;
		nb = utf8CheckByte(buf[j]);
		if (nb >= 0) {
			if (nb > 0) {
				if (nb === 2) nb = 0;
				else self.lastNeed = nb - 3;
			}
			return nb;
		}
		return 0;
	}
	function utf8CheckExtraBytes(self, buf, p) {
		if ((buf[0] & 192) !== 128) {
			self.lastNeed = 0;
			return "�";
		}
		if (self.lastNeed > 1 && buf.length > 1) {
			if ((buf[1] & 192) !== 128) {
				self.lastNeed = 1;
				return "�";
			}
			if (self.lastNeed > 2 && buf.length > 2) {
				if ((buf[2] & 192) !== 128) {
					self.lastNeed = 2;
					return "�";
				}
			}
		}
	}
	function utf8FillLast(buf) {
		var p = this.lastTotal - this.lastNeed;
		var r = utf8CheckExtraBytes(this, buf, p);
		if (r !== void 0) return r;
		if (this.lastNeed <= buf.length) {
			buf.copy(this.lastChar, p, 0, this.lastNeed);
			return this.lastChar.toString(this.encoding, 0, this.lastTotal);
		}
		buf.copy(this.lastChar, p, 0, buf.length);
		this.lastNeed -= buf.length;
	}
	function utf8Text(buf, i) {
		var total = utf8CheckIncomplete(this, buf, i);
		if (!this.lastNeed) return buf.toString("utf8", i);
		this.lastTotal = total;
		var end = buf.length - (total - this.lastNeed);
		buf.copy(this.lastChar, 0, end);
		return buf.toString("utf8", i, end);
	}
	function utf8End(buf) {
		var r = buf && buf.length ? this.write(buf) : "";
		if (this.lastNeed) return r + "�";
		return r;
	}
	function utf16Text(buf, i) {
		if ((buf.length - i) % 2 === 0) {
			var r = buf.toString("utf16le", i);
			if (r) {
				var c = r.charCodeAt(r.length - 1);
				if (c >= 55296 && c <= 56319) {
					this.lastNeed = 2;
					this.lastTotal = 4;
					this.lastChar[0] = buf[buf.length - 2];
					this.lastChar[1] = buf[buf.length - 1];
					return r.slice(0, -1);
				}
			}
			return r;
		}
		this.lastNeed = 1;
		this.lastTotal = 2;
		this.lastChar[0] = buf[buf.length - 1];
		return buf.toString("utf16le", i, buf.length - 1);
	}
	function utf16End(buf) {
		var r = buf && buf.length ? this.write(buf) : "";
		if (this.lastNeed) {
			var end = this.lastTotal - this.lastNeed;
			return r + this.lastChar.toString("utf16le", 0, end);
		}
		return r;
	}
	function base64Text(buf, i) {
		var n = (buf.length - i) % 3;
		if (n === 0) return buf.toString("base64", i);
		this.lastNeed = 3 - n;
		this.lastTotal = 3;
		if (n === 1) this.lastChar[0] = buf[buf.length - 1];
		else {
			this.lastChar[0] = buf[buf.length - 2];
			this.lastChar[1] = buf[buf.length - 1];
		}
		return buf.toString("base64", i, buf.length - n);
	}
	function base64End(buf) {
		var r = buf && buf.length ? this.write(buf) : "";
		if (this.lastNeed) return r + this.lastChar.toString("base64", 0, 3 - this.lastNeed);
		return r;
	}
	function simpleWrite(buf) {
		return buf.toString(this.encoding);
	}
	function simpleEnd(buf) {
		return buf && buf.length ? this.write(buf) : "";
	}
}));
// node_modules/readable-stream/lib/_stream_readable.js
var require__stream_readable = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var pna = require_process_nextick_args();
	module.exports = Readable;
	var isArray = require_isarray();
	var Duplex;
	Readable.ReadableState = ReadableState;
	__require("events").EventEmitter;
	var EElistenerCount = function(emitter, type) {
		return emitter.listeners(type).length;
	};
	var Stream = require_stream();
	var Buffer = require_safe_buffer().Buffer;
	var OurUint8Array = (typeof global !== "undefined" ? global : typeof window !== "undefined" ? window : typeof self !== "undefined" ? self : {}).Uint8Array || function() {};
	function _uint8ArrayToBuffer(chunk) {
		return Buffer.from(chunk);
	}
	function _isUint8Array(obj) {
		return Buffer.isBuffer(obj) || obj instanceof OurUint8Array;
	}
	var util = Object.create(require_util());
	util.inherits = require_inherits();
	var debugUtil = __require("util");
	var debug = void 0;
	if (debugUtil && debugUtil.debuglog) debug = debugUtil.debuglog("stream");
	else debug = function() {};
	var BufferList = require_BufferList();
	var destroyImpl = require_destroy();
	var StringDecoder;
	util.inherits(Readable, Stream);
	var kProxyEvents = [
		"error",
		"close",
		"destroy",
		"pause",
		"resume"
	];
	function prependListener(emitter, event, fn) {
		if (typeof emitter.prependListener === "function") return emitter.prependListener(event, fn);
		if (!emitter._events || !emitter._events[event]) emitter.on(event, fn);
		else if (isArray(emitter._events[event])) emitter._events[event].unshift(fn);
		else emitter._events[event] = [fn, emitter._events[event]];
	}
	function ReadableState(options, stream) {
		Duplex = Duplex || require__stream_duplex();
		options = options || {};
		var isDuplex = stream instanceof Duplex;
		this.objectMode = !!options.objectMode;
		if (isDuplex) this.objectMode = this.objectMode || !!options.readableObjectMode;
		var hwm = options.highWaterMark;
		var readableHwm = options.readableHighWaterMark;
		var defaultHwm = this.objectMode ? 16 : 16384;
		if (hwm || hwm === 0) this.highWaterMark = hwm;
		else if (isDuplex && (readableHwm || readableHwm === 0)) this.highWaterMark = readableHwm;
		else this.highWaterMark = defaultHwm;
		this.highWaterMark = Math.floor(this.highWaterMark);
		this.buffer = new BufferList();
		this.length = 0;
		this.pipes = null;
		this.pipesCount = 0;
		this.flowing = null;
		this.ended = false;
		this.endEmitted = false;
		this.reading = false;
		this.sync = true;
		this.needReadable = false;
		this.emittedReadable = false;
		this.readableListening = false;
		this.resumeScheduled = false;
		this.destroyed = false;
		this.defaultEncoding = options.defaultEncoding || "utf8";
		this.awaitDrain = 0;
		this.readingMore = false;
		this.decoder = null;
		this.encoding = null;
		if (options.encoding) {
			if (!StringDecoder) StringDecoder = require_string_decoder().StringDecoder;
			this.decoder = new StringDecoder(options.encoding);
			this.encoding = options.encoding;
		}
	}
	function Readable(options) {
		Duplex = Duplex || require__stream_duplex();
		if (!(this instanceof Readable)) return new Readable(options);
		this._readableState = new ReadableState(options, this);
		this.readable = true;
		if (options) {
			if (typeof options.read === "function") this._read = options.read;
			if (typeof options.destroy === "function") this._destroy = options.destroy;
		}
		Stream.call(this);
	}
	Object.defineProperty(Readable.prototype, "destroyed", {
		get: function() {
			if (this._readableState === void 0) return false;
			return this._readableState.destroyed;
		},
		set: function(value) {
			if (!this._readableState) return;
			this._readableState.destroyed = value;
		}
	});
	Readable.prototype.destroy = destroyImpl.destroy;
	Readable.prototype._undestroy = destroyImpl.undestroy;
	Readable.prototype._destroy = function(err, cb) {
		this.push(null);
		cb(err);
	};
	Readable.prototype.push = function(chunk, encoding) {
		var state = this._readableState;
		var skipChunkCheck;
		if (!state.objectMode) {
			if (typeof chunk === "string") {
				encoding = encoding || state.defaultEncoding;
				if (encoding !== state.encoding) {
					chunk = Buffer.from(chunk, encoding);
					encoding = "";
				}
				skipChunkCheck = true;
			}
		} else skipChunkCheck = true;
		return readableAddChunk(this, chunk, encoding, false, skipChunkCheck);
	};
	Readable.prototype.unshift = function(chunk) {
		return readableAddChunk(this, chunk, null, true, false);
	};
	function readableAddChunk(stream, chunk, encoding, addToFront, skipChunkCheck) {
		var state = stream._readableState;
		if (chunk === null) {
			state.reading = false;
			onEofChunk(stream, state);
		} else {
			var er;
			if (!skipChunkCheck) er = chunkInvalid(state, chunk);
			if (er) stream.emit("error", er);
			else if (state.objectMode || chunk && chunk.length > 0) {
				if (typeof chunk !== "string" && !state.objectMode && Object.getPrototypeOf(chunk) !== Buffer.prototype) chunk = _uint8ArrayToBuffer(chunk);
				if (addToFront) {
					if (state.endEmitted) stream.emit("error", /* @__PURE__ */ new Error("stream.unshift() after end event"));
					else addChunk(stream, state, chunk, true);
				} else if (state.ended) stream.emit("error", /* @__PURE__ */ new Error("stream.push() after EOF"));
				else {
					state.reading = false;
					if (state.decoder && !encoding) {
						chunk = state.decoder.write(chunk);
						if (state.objectMode || chunk.length !== 0) addChunk(stream, state, chunk, false);
						else maybeReadMore(stream, state);
					} else addChunk(stream, state, chunk, false);
				}
			} else if (!addToFront) state.reading = false;
		}
		return needMoreData(state);
	}
	function addChunk(stream, state, chunk, addToFront) {
		if (state.flowing && state.length === 0 && !state.sync) {
			stream.emit("data", chunk);
			stream.read(0);
		} else {
			state.length += state.objectMode ? 1 : chunk.length;
			if (addToFront) state.buffer.unshift(chunk);
			else state.buffer.push(chunk);
			if (state.needReadable) emitReadable(stream);
		}
		maybeReadMore(stream, state);
	}
	function chunkInvalid(state, chunk) {
		var er;
		if (!_isUint8Array(chunk) && typeof chunk !== "string" && chunk !== void 0 && !state.objectMode) er = /* @__PURE__ */ new TypeError("Invalid non-string/buffer chunk");
		return er;
	}
	function needMoreData(state) {
		return !state.ended && (state.needReadable || state.length < state.highWaterMark || state.length === 0);
	}
	Readable.prototype.isPaused = function() {
		return this._readableState.flowing === false;
	};
	Readable.prototype.setEncoding = function(enc) {
		if (!StringDecoder) StringDecoder = require_string_decoder().StringDecoder;
		this._readableState.decoder = new StringDecoder(enc);
		this._readableState.encoding = enc;
		return this;
	};
	var MAX_HWM = 8388608;
	function computeNewHighWaterMark(n) {
		if (n >= MAX_HWM) n = MAX_HWM;
		else {
			n--;
			n |= n >>> 1;
			n |= n >>> 2;
			n |= n >>> 4;
			n |= n >>> 8;
			n |= n >>> 16;
			n++;
		}
		return n;
	}
	function howMuchToRead(n, state) {
		if (n <= 0 || state.length === 0 && state.ended) return 0;
		if (state.objectMode) return 1;
		if (n !== n) {
			if (state.flowing && state.length) return state.buffer.head.data.length;
			else return state.length;
		}
		if (n > state.highWaterMark) state.highWaterMark = computeNewHighWaterMark(n);
		if (n <= state.length) return n;
		if (!state.ended) {
			state.needReadable = true;
			return 0;
		}
		return state.length;
	}
	Readable.prototype.read = function(n) {
		debug("read", n);
		n = parseInt(n, 10);
		var state = this._readableState;
		var nOrig = n;
		if (n !== 0) state.emittedReadable = false;
		if (n === 0 && state.needReadable && (state.length >= state.highWaterMark || state.ended)) {
			debug("read: emitReadable", state.length, state.ended);
			if (state.length === 0 && state.ended) endReadable(this);
			else emitReadable(this);
			return null;
		}
		n = howMuchToRead(n, state);
		if (n === 0 && state.ended) {
			if (state.length === 0) endReadable(this);
			return null;
		}
		var doRead = state.needReadable;
		debug("need readable", doRead);
		if (state.length === 0 || state.length - n < state.highWaterMark) {
			doRead = true;
			debug("length less than watermark", doRead);
		}
		if (state.ended || state.reading) {
			doRead = false;
			debug("reading or ended", doRead);
		} else if (doRead) {
			debug("do read");
			state.reading = true;
			state.sync = true;
			if (state.length === 0) state.needReadable = true;
			this._read(state.highWaterMark);
			state.sync = false;
			if (!state.reading) n = howMuchToRead(nOrig, state);
		}
		var ret;
		if (n > 0) ret = fromList(n, state);
		else ret = null;
		if (ret === null) {
			state.needReadable = true;
			n = 0;
		} else state.length -= n;
		if (state.length === 0) {
			if (!state.ended) state.needReadable = true;
			if (nOrig !== n && state.ended) endReadable(this);
		}
		if (ret !== null) this.emit("data", ret);
		return ret;
	};
	function onEofChunk(stream, state) {
		if (state.ended) return;
		if (state.decoder) {
			var chunk = state.decoder.end();
			if (chunk && chunk.length) {
				state.buffer.push(chunk);
				state.length += state.objectMode ? 1 : chunk.length;
			}
		}
		state.ended = true;
		emitReadable(stream);
	}
	function emitReadable(stream) {
		var state = stream._readableState;
		state.needReadable = false;
		if (!state.emittedReadable) {
			debug("emitReadable", state.flowing);
			state.emittedReadable = true;
			if (state.sync) pna.nextTick(emitReadable_, stream);
			else emitReadable_(stream);
		}
	}
	function emitReadable_(stream) {
		debug("emit readable");
		stream.emit("readable");
		flow(stream);
	}
	function maybeReadMore(stream, state) {
		if (!state.readingMore) {
			state.readingMore = true;
			pna.nextTick(maybeReadMore_, stream, state);
		}
	}
	function maybeReadMore_(stream, state) {
		var len = state.length;
		while (!state.reading && !state.flowing && !state.ended && state.length < state.highWaterMark) {
			debug("maybeReadMore read 0");
			stream.read(0);
			if (len === state.length) break;
			else len = state.length;
		}
		state.readingMore = false;
	}
	Readable.prototype._read = function(n) {
		this.emit("error", /* @__PURE__ */ new Error("_read() is not implemented"));
	};
	Readable.prototype.pipe = function(dest, pipeOpts) {
		var src = this;
		var state = this._readableState;
		switch (state.pipesCount) {
			case 0:
				state.pipes = dest;
				break;
			case 1:
				state.pipes = [state.pipes, dest];
				break;
			default: state.pipes.push(dest);
		}
		state.pipesCount += 1;
		debug("pipe count=%d opts=%j", state.pipesCount, pipeOpts);
		var endFn = (!pipeOpts || pipeOpts.end !== false) && dest !== process.stdout && dest !== process.stderr ? onend : unpipe;
		if (state.endEmitted) pna.nextTick(endFn);
		else src.once("end", endFn);
		dest.on("unpipe", onunpipe);
		function onunpipe(readable, unpipeInfo) {
			debug("onunpipe");
			if (readable === src) {
				if (unpipeInfo && unpipeInfo.hasUnpiped === false) {
					unpipeInfo.hasUnpiped = true;
					cleanup();
				}
			}
		}
		function onend() {
			debug("onend");
			dest.end();
		}
		var ondrain = pipeOnDrain(src);
		dest.on("drain", ondrain);
		var cleanedUp = false;
		function cleanup() {
			debug("cleanup");
			dest.removeListener("close", onclose);
			dest.removeListener("finish", onfinish);
			dest.removeListener("drain", ondrain);
			dest.removeListener("error", onerror);
			dest.removeListener("unpipe", onunpipe);
			src.removeListener("end", onend);
			src.removeListener("end", unpipe);
			src.removeListener("data", ondata);
			cleanedUp = true;
			if (state.awaitDrain && (!dest._writableState || dest._writableState.needDrain)) ondrain();
		}
		var increasedAwaitDrain = false;
		src.on("data", ondata);
		function ondata(chunk) {
			debug("ondata");
			increasedAwaitDrain = false;
			if (false === dest.write(chunk) && !increasedAwaitDrain) {
				if ((state.pipesCount === 1 && state.pipes === dest || state.pipesCount > 1 && indexOf(state.pipes, dest) !== -1) && !cleanedUp) {
					debug("false write response, pause", state.awaitDrain);
					state.awaitDrain++;
					increasedAwaitDrain = true;
				}
				src.pause();
			}
		}
		function onerror(er) {
			debug("onerror", er);
			unpipe();
			dest.removeListener("error", onerror);
			if (EElistenerCount(dest, "error") === 0) dest.emit("error", er);
		}
		prependListener(dest, "error", onerror);
		function onclose() {
			dest.removeListener("finish", onfinish);
			unpipe();
		}
		dest.once("close", onclose);
		function onfinish() {
			debug("onfinish");
			dest.removeListener("close", onclose);
			unpipe();
		}
		dest.once("finish", onfinish);
		function unpipe() {
			debug("unpipe");
			src.unpipe(dest);
		}
		dest.emit("pipe", src);
		if (!state.flowing) {
			debug("pipe resume");
			src.resume();
		}
		return dest;
	};
	function pipeOnDrain(src) {
		return function() {
			var state = src._readableState;
			debug("pipeOnDrain", state.awaitDrain);
			if (state.awaitDrain) state.awaitDrain--;
			if (state.awaitDrain === 0 && EElistenerCount(src, "data")) {
				state.flowing = true;
				flow(src);
			}
		};
	}
	Readable.prototype.unpipe = function(dest) {
		var state = this._readableState;
		var unpipeInfo = { hasUnpiped: false };
		if (state.pipesCount === 0) return this;
		if (state.pipesCount === 1) {
			if (dest && dest !== state.pipes) return this;
			if (!dest) dest = state.pipes;
			state.pipes = null;
			state.pipesCount = 0;
			state.flowing = false;
			if (dest) dest.emit("unpipe", this, unpipeInfo);
			return this;
		}
		if (!dest) {
			var dests = state.pipes;
			var len = state.pipesCount;
			state.pipes = null;
			state.pipesCount = 0;
			state.flowing = false;
			for (var i = 0; i < len; i++) dests[i].emit("unpipe", this, { hasUnpiped: false });
			return this;
		}
		var index = indexOf(state.pipes, dest);
		if (index === -1) return this;
		state.pipes.splice(index, 1);
		state.pipesCount -= 1;
		if (state.pipesCount === 1) state.pipes = state.pipes[0];
		dest.emit("unpipe", this, unpipeInfo);
		return this;
	};
	Readable.prototype.on = function(ev, fn) {
		var res = Stream.prototype.on.call(this, ev, fn);
		if (ev === "data") {
			if (this._readableState.flowing !== false) this.resume();
		} else if (ev === "readable") {
			var state = this._readableState;
			if (!state.endEmitted && !state.readableListening) {
				state.readableListening = state.needReadable = true;
				state.emittedReadable = false;
				if (!state.reading) pna.nextTick(nReadingNextTick, this);
				else if (state.length) emitReadable(this);
			}
		}
		return res;
	};
	Readable.prototype.addListener = Readable.prototype.on;
	function nReadingNextTick(self) {
		debug("readable nexttick read 0");
		self.read(0);
	}
	Readable.prototype.resume = function() {
		var state = this._readableState;
		if (!state.flowing) {
			debug("resume");
			state.flowing = true;
			resume(this, state);
		}
		return this;
	};
	function resume(stream, state) {
		if (!state.resumeScheduled) {
			state.resumeScheduled = true;
			pna.nextTick(resume_, stream, state);
		}
	}
	function resume_(stream, state) {
		if (!state.reading) {
			debug("resume read 0");
			stream.read(0);
		}
		state.resumeScheduled = false;
		state.awaitDrain = 0;
		stream.emit("resume");
		flow(stream);
		if (state.flowing && !state.reading) stream.read(0);
	}
	Readable.prototype.pause = function() {
		debug("call pause flowing=%j", this._readableState.flowing);
		if (false !== this._readableState.flowing) {
			debug("pause");
			this._readableState.flowing = false;
			this.emit("pause");
		}
		return this;
	};
	function flow(stream) {
		var state = stream._readableState;
		debug("flow", state.flowing);
		while (state.flowing && stream.read() !== null);
	}
	Readable.prototype.wrap = function(stream) {
		var _this = this;
		var state = this._readableState;
		var paused = false;
		stream.on("end", function() {
			debug("wrapped end");
			if (state.decoder && !state.ended) {
				var chunk = state.decoder.end();
				if (chunk && chunk.length) _this.push(chunk);
			}
			_this.push(null);
		});
		stream.on("data", function(chunk) {
			debug("wrapped data");
			if (state.decoder) chunk = state.decoder.write(chunk);
			if (state.objectMode && (chunk === null || chunk === void 0)) return;
			else if (!state.objectMode && (!chunk || !chunk.length)) return;
			if (!_this.push(chunk)) {
				paused = true;
				stream.pause();
			}
		});
		for (var i in stream) if (this[i] === void 0 && typeof stream[i] === "function") this[i] = function(method) {
			return function() {
				return stream[method].apply(stream, arguments);
			};
		}(i);
		for (var n = 0; n < kProxyEvents.length; n++) stream.on(kProxyEvents[n], this.emit.bind(this, kProxyEvents[n]));
		this._read = function(n) {
			debug("wrapped _read", n);
			if (paused) {
				paused = false;
				stream.resume();
			}
		};
		return this;
	};
	Object.defineProperty(Readable.prototype, "readableHighWaterMark", {
		enumerable: false,
		get: function() {
			return this._readableState.highWaterMark;
		}
	});
	Readable._fromList = fromList;
	function fromList(n, state) {
		if (state.length === 0) return null;
		var ret;
		if (state.objectMode) ret = state.buffer.shift();
		else if (!n || n >= state.length) {
			if (state.decoder) ret = state.buffer.join("");
			else if (state.buffer.length === 1) ret = state.buffer.head.data;
			else ret = state.buffer.concat(state.length);
			state.buffer.clear();
		} else ret = fromListPartial(n, state.buffer, state.decoder);
		return ret;
	}
	function fromListPartial(n, list, hasStrings) {
		var ret;
		if (n < list.head.data.length) {
			ret = list.head.data.slice(0, n);
			list.head.data = list.head.data.slice(n);
		} else if (n === list.head.data.length) ret = list.shift();
		else ret = hasStrings ? copyFromBufferString(n, list) : copyFromBuffer(n, list);
		return ret;
	}
	function copyFromBufferString(n, list) {
		var p = list.head;
		var c = 1;
		var ret = p.data;
		n -= ret.length;
		while (p = p.next) {
			var str = p.data;
			var nb = n > str.length ? str.length : n;
			if (nb === str.length) ret += str;
			else ret += str.slice(0, n);
			n -= nb;
			if (n === 0) {
				if (nb === str.length) {
					++c;
					if (p.next) list.head = p.next;
					else list.head = list.tail = null;
				} else {
					list.head = p;
					p.data = str.slice(nb);
				}
				break;
			}
			++c;
		}
		list.length -= c;
		return ret;
	}
	function copyFromBuffer(n, list) {
		var ret = Buffer.allocUnsafe(n);
		var p = list.head;
		var c = 1;
		p.data.copy(ret);
		n -= p.data.length;
		while (p = p.next) {
			var buf = p.data;
			var nb = n > buf.length ? buf.length : n;
			buf.copy(ret, ret.length - n, 0, nb);
			n -= nb;
			if (n === 0) {
				if (nb === buf.length) {
					++c;
					if (p.next) list.head = p.next;
					else list.head = list.tail = null;
				} else {
					list.head = p;
					p.data = buf.slice(nb);
				}
				break;
			}
			++c;
		}
		list.length -= c;
		return ret;
	}
	function endReadable(stream) {
		var state = stream._readableState;
		if (state.length > 0) throw new Error("\"endReadable()\" called on non-empty stream");
		if (!state.endEmitted) {
			state.ended = true;
			pna.nextTick(endReadableNT, state, stream);
		}
	}
	function endReadableNT(state, stream) {
		if (!state.endEmitted && state.length === 0) {
			state.endEmitted = true;
			stream.readable = false;
			stream.emit("end");
		}
	}
	function indexOf(xs, x) {
		for (var i = 0, l = xs.length; i < l; i++) if (xs[i] === x) return i;
		return -1;
	}
}));
// node_modules/readable-stream/lib/_stream_transform.js
var require__stream_transform = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = Transform;
	var Duplex = require__stream_duplex();
	var util = Object.create(require_util());
	util.inherits = require_inherits();
	util.inherits(Transform, Duplex);
	function afterTransform(er, data) {
		var ts = this._transformState;
		ts.transforming = false;
		var cb = ts.writecb;
		if (!cb) return this.emit("error", /* @__PURE__ */ new Error("write callback called multiple times"));
		ts.writechunk = null;
		ts.writecb = null;
		if (data != null) this.push(data);
		cb(er);
		var rs = this._readableState;
		rs.reading = false;
		if (rs.needReadable || rs.length < rs.highWaterMark) this._read(rs.highWaterMark);
	}
	function Transform(options) {
		if (!(this instanceof Transform)) return new Transform(options);
		Duplex.call(this, options);
		this._transformState = {
			afterTransform: afterTransform.bind(this),
			needTransform: false,
			transforming: false,
			writecb: null,
			writechunk: null,
			writeencoding: null
		};
		this._readableState.needReadable = true;
		this._readableState.sync = false;
		if (options) {
			if (typeof options.transform === "function") this._transform = options.transform;
			if (typeof options.flush === "function") this._flush = options.flush;
		}
		this.on("prefinish", prefinish);
	}
	function prefinish() {
		var _this = this;
		if (typeof this._flush === "function") this._flush(function(er, data) {
			done(_this, er, data);
		});
		else done(this, null, null);
	}
	Transform.prototype.push = function(chunk, encoding) {
		this._transformState.needTransform = false;
		return Duplex.prototype.push.call(this, chunk, encoding);
	};
	Transform.prototype._transform = function(chunk, encoding, cb) {
		throw new Error("_transform() is not implemented");
	};
	Transform.prototype._write = function(chunk, encoding, cb) {
		var ts = this._transformState;
		ts.writecb = cb;
		ts.writechunk = chunk;
		ts.writeencoding = encoding;
		if (!ts.transforming) {
			var rs = this._readableState;
			if (ts.needTransform || rs.needReadable || rs.length < rs.highWaterMark) this._read(rs.highWaterMark);
		}
	};
	Transform.prototype._read = function(n) {
		var ts = this._transformState;
		if (ts.writechunk !== null && ts.writecb && !ts.transforming) {
			ts.transforming = true;
			this._transform(ts.writechunk, ts.writeencoding, ts.afterTransform);
		} else ts.needTransform = true;
	};
	Transform.prototype._destroy = function(err, cb) {
		var _this2 = this;
		Duplex.prototype._destroy.call(this, err, function(err2) {
			cb(err2);
			_this2.emit("close");
		});
	};
	function done(stream, er, data) {
		if (er) return stream.emit("error", er);
		if (data != null) stream.push(data);
		if (stream._writableState.length) throw new Error("Calling transform done when ws.length != 0");
		if (stream._transformState.transforming) throw new Error("Calling transform done when still transforming");
		return stream.push(null);
	}
}));
// node_modules/readable-stream/lib/_stream_passthrough.js
var require__stream_passthrough = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = PassThrough;
	var Transform = require__stream_transform();
	var util = Object.create(require_util());
	util.inherits = require_inherits();
	util.inherits(PassThrough, Transform);
	function PassThrough(options) {
		if (!(this instanceof PassThrough)) return new PassThrough(options);
		Transform.call(this, options);
	}
	PassThrough.prototype._transform = function(chunk, encoding, cb) {
		cb(null, chunk);
	};
}));
// node_modules/readable-stream/readable.js
var require_readable = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Stream = __require("stream");
	if (process.env.READABLE_STREAM === "disable" && Stream) {
		module.exports = Stream;
		exports = module.exports = Stream.Readable;
		exports.Readable = Stream.Readable;
		exports.Writable = Stream.Writable;
		exports.Duplex = Stream.Duplex;
		exports.Transform = Stream.Transform;
		exports.PassThrough = Stream.PassThrough;
		exports.Stream = Stream;
	} else {
		exports = module.exports = require__stream_readable();
		exports.Stream = Stream || exports;
		exports.Readable = exports;
		exports.Writable = require__stream_writable();
		exports.Duplex = require__stream_duplex();
		exports.Transform = require__stream_transform();
		exports.PassThrough = require__stream_passthrough();
	}
}));
// node_modules/jszip/lib/support.js
var require_support = /* @__PURE__ */ __commonJSMin(((exports) => {
	exports.base64 = true;
	exports.array = true;
	exports.string = true;
	exports.arraybuffer = typeof ArrayBuffer !== "undefined" && typeof Uint8Array !== "undefined";
	exports.nodebuffer = typeof Buffer !== "undefined";
	exports.uint8array = typeof Uint8Array !== "undefined";
	if (typeof ArrayBuffer === "undefined") exports.blob = false;
	else {
		var buffer = /* @__PURE__ */ new ArrayBuffer(0);
		try {
			exports.blob = new Blob([buffer], { type: "application/zip" }).size === 0;
		} catch (e) {
			try {
				var builder = new (self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder)();
				builder.append(buffer);
				exports.blob = builder.getBlob("application/zip").size === 0;
			} catch (e) {
				exports.blob = false;
			}
		}
	}
	try {
		exports.nodestream = !!require_readable().Readable;
	} catch (e) {
		exports.nodestream = false;
	}
}));
// node_modules/jszip/lib/base64.js
var require_base64 = /* @__PURE__ */ __commonJSMin(((exports) => {
	var utils = require_utils();
	var support = require_support();
	var _keyStr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
	exports.encode = function(input) {
		var output = [];
		var chr1, chr2, chr3, enc1, enc2, enc3, enc4;
		var i = 0, len = input.length, remainingBytes = len;
		var isArray = utils.getTypeOf(input) !== "string";
		while (i < input.length) {
			remainingBytes = len - i;
			if (!isArray) {
				chr1 = input.charCodeAt(i++);
				chr2 = i < len ? input.charCodeAt(i++) : 0;
				chr3 = i < len ? input.charCodeAt(i++) : 0;
			} else {
				chr1 = input[i++];
				chr2 = i < len ? input[i++] : 0;
				chr3 = i < len ? input[i++] : 0;
			}
			enc1 = chr1 >> 2;
			enc2 = (chr1 & 3) << 4 | chr2 >> 4;
			enc3 = remainingBytes > 1 ? (chr2 & 15) << 2 | chr3 >> 6 : 64;
			enc4 = remainingBytes > 2 ? chr3 & 63 : 64;
			output.push(_keyStr.charAt(enc1) + _keyStr.charAt(enc2) + _keyStr.charAt(enc3) + _keyStr.charAt(enc4));
		}
		return output.join("");
	};
	exports.decode = function(input) {
		var chr1, chr2, chr3;
		var enc1, enc2, enc3, enc4;
		var i = 0, resultIndex = 0;
		var dataUrlPrefix = "data:";
		if (input.substr(0, dataUrlPrefix.length) === dataUrlPrefix) throw new Error("Invalid base64 input, it looks like a data url.");
		input = input.replace(/[^A-Za-z0-9+/=]/g, "");
		var totalLength = input.length * 3 / 4;
		if (input.charAt(input.length - 1) === _keyStr.charAt(64)) totalLength--;
		if (input.charAt(input.length - 2) === _keyStr.charAt(64)) totalLength--;
		if (totalLength % 1 !== 0) throw new Error("Invalid base64 input, bad content length.");
		var output;
		if (support.uint8array) output = new Uint8Array(totalLength | 0);
		else output = new Array(totalLength | 0);
		while (i < input.length) {
			enc1 = _keyStr.indexOf(input.charAt(i++));
			enc2 = _keyStr.indexOf(input.charAt(i++));
			enc3 = _keyStr.indexOf(input.charAt(i++));
			enc4 = _keyStr.indexOf(input.charAt(i++));
			chr1 = enc1 << 2 | enc2 >> 4;
			chr2 = (enc2 & 15) << 4 | enc3 >> 2;
			chr3 = (enc3 & 3) << 6 | enc4;
			output[resultIndex++] = chr1;
			if (enc3 !== 64) output[resultIndex++] = chr2;
			if (enc4 !== 64) output[resultIndex++] = chr3;
		}
		return output;
	};
}));
// node_modules/jszip/lib/nodejsUtils.js
var require_nodejsUtils = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = {
		/**
		* True if this is running in Nodejs, will be undefined in a browser.
		* In a browser, browserify won't include this file and the whole module
		* will be resolved an empty object.
		*/
		isNode: typeof Buffer !== "undefined",
		/**
		* Create a new nodejs Buffer from an existing content.
		* @param {Object} data the data to pass to the constructor.
		* @param {String} encoding the encoding to use.
		* @return {Buffer} a new Buffer.
		*/
		newBufferFrom: function(data, encoding) {
			if (Buffer.from && Buffer.from !== Uint8Array.from) return Buffer.from(data, encoding);
			else {
				if (typeof data === "number") throw new Error("The \"data\" argument must not be a number");
				return new Buffer(data, encoding);
			}
		},
		/**
		* Create a new nodejs Buffer with the specified size.
		* @param {Integer} size the size of the buffer.
		* @return {Buffer} a new Buffer.
		*/
		allocBuffer: function(size) {
			if (Buffer.alloc) return Buffer.alloc(size);
			else {
				var buf = new Buffer(size);
				buf.fill(0);
				return buf;
			}
		},
		/**
		* Find out if an object is a Buffer.
		* @param {Object} b the object to test.
		* @return {Boolean} true if the object is a Buffer, false otherwise.
		*/
		isBuffer: function(b) {
			return Buffer.isBuffer(b);
		},
		isStream: function(obj) {
			return obj && typeof obj.on === "function" && typeof obj.pause === "function" && typeof obj.resume === "function";
		}
	};
}));
// node_modules/immediate/lib/index.js
var require_lib$2 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Mutation = global.MutationObserver || global.WebKitMutationObserver;
	var scheduleDrain;
	if (process.browser) {
		if (Mutation) {
			var called = 0;
			var observer = new Mutation(nextTick);
			var element = global.document.createTextNode("");
			observer.observe(element, { characterData: true });
			scheduleDrain = function() {
				element.data = called = ++called % 2;
			};
		} else if (!global.setImmediate && typeof global.MessageChannel !== "undefined") {
			var channel = new global.MessageChannel();
			channel.port1.onmessage = nextTick;
			scheduleDrain = function() {
				channel.port2.postMessage(0);
			};
		} else if ("document" in global && "onreadystatechange" in global.document.createElement("script")) scheduleDrain = function() {
			var scriptEl = global.document.createElement("script");
			scriptEl.onreadystatechange = function() {
				nextTick();
				scriptEl.onreadystatechange = null;
				scriptEl.parentNode.removeChild(scriptEl);
				scriptEl = null;
			};
			global.document.documentElement.appendChild(scriptEl);
		};
		else scheduleDrain = function() {
			setTimeout(nextTick, 0);
		};
	} else scheduleDrain = function() {
		process.nextTick(nextTick);
	};
	var draining;
	var queue = [];
	function nextTick() {
		draining = true;
		var i, oldQueue;
		var len = queue.length;
		while (len) {
			oldQueue = queue;
			queue = [];
			i = -1;
			while (++i < len) oldQueue[i]();
			len = queue.length;
		}
		draining = false;
	}
	module.exports = immediate;
	function immediate(task) {
		if (queue.push(task) === 1 && !draining) scheduleDrain();
	}
}));
// node_modules/lie/lib/index.js
var require_lib$1 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var immediate = require_lib$2();
	/* istanbul ignore next */
	function INTERNAL() {}
	var handlers = {};
	var REJECTED = ["REJECTED"];
	var FULFILLED = ["FULFILLED"];
	var PENDING = ["PENDING"];
	/* istanbul ignore else */
	if (!process.browser) var UNHANDLED = ["UNHANDLED"];
	module.exports = Promise;
	function Promise(resolver) {
		if (typeof resolver !== "function") throw new TypeError("resolver must be a function");
		this.state = PENDING;
		this.queue = [];
		this.outcome = void 0;
		/* istanbul ignore else */
		if (!process.browser) this.handled = UNHANDLED;
		if (resolver !== INTERNAL) safelyResolveThenable(this, resolver);
	}
	Promise.prototype.finally = function(callback) {
		if (typeof callback !== "function") return this;
		var p = this.constructor;
		return this.then(resolve, reject);
		function resolve(value) {
			function yes() {
				return value;
			}
			return p.resolve(callback()).then(yes);
		}
		function reject(reason) {
			function no() {
				throw reason;
			}
			return p.resolve(callback()).then(no);
		}
	};
	Promise.prototype.catch = function(onRejected) {
		return this.then(null, onRejected);
	};
	Promise.prototype.then = function(onFulfilled, onRejected) {
		if (typeof onFulfilled !== "function" && this.state === FULFILLED || typeof onRejected !== "function" && this.state === REJECTED) return this;
		var promise = new this.constructor(INTERNAL);
		/* istanbul ignore else */
		if (!process.browser) {
			if (this.handled === UNHANDLED) this.handled = null;
		}
		if (this.state !== PENDING) unwrap(promise, this.state === FULFILLED ? onFulfilled : onRejected, this.outcome);
		else this.queue.push(new QueueItem(promise, onFulfilled, onRejected));
		return promise;
	};
	function QueueItem(promise, onFulfilled, onRejected) {
		this.promise = promise;
		if (typeof onFulfilled === "function") {
			this.onFulfilled = onFulfilled;
			this.callFulfilled = this.otherCallFulfilled;
		}
		if (typeof onRejected === "function") {
			this.onRejected = onRejected;
			this.callRejected = this.otherCallRejected;
		}
	}
	QueueItem.prototype.callFulfilled = function(value) {
		handlers.resolve(this.promise, value);
	};
	QueueItem.prototype.otherCallFulfilled = function(value) {
		unwrap(this.promise, this.onFulfilled, value);
	};
	QueueItem.prototype.callRejected = function(value) {
		handlers.reject(this.promise, value);
	};
	QueueItem.prototype.otherCallRejected = function(value) {
		unwrap(this.promise, this.onRejected, value);
	};
	function unwrap(promise, func, value) {
		immediate(function() {
			var returnValue;
			try {
				returnValue = func(value);
			} catch (e) {
				return handlers.reject(promise, e);
			}
			if (returnValue === promise) handlers.reject(promise, /* @__PURE__ */ new TypeError("Cannot resolve promise with itself"));
			else handlers.resolve(promise, returnValue);
		});
	}
	handlers.resolve = function(self, value) {
		var result = tryCatch(getThen, value);
		if (result.status === "error") return handlers.reject(self, result.value);
		var thenable = result.value;
		if (thenable) safelyResolveThenable(self, thenable);
		else {
			self.state = FULFILLED;
			self.outcome = value;
			var i = -1;
			var len = self.queue.length;
			while (++i < len) self.queue[i].callFulfilled(value);
		}
		return self;
	};
	handlers.reject = function(self, error) {
		self.state = REJECTED;
		self.outcome = error;
		/* istanbul ignore else */
		if (!process.browser) {
			if (self.handled === UNHANDLED) immediate(function() {
				if (self.handled === UNHANDLED) process.emit("unhandledRejection", error, self);
			});
		}
		var i = -1;
		var len = self.queue.length;
		while (++i < len) self.queue[i].callRejected(error);
		return self;
	};
	function getThen(obj) {
		var then = obj && obj.then;
		if (obj && (typeof obj === "object" || typeof obj === "function") && typeof then === "function") return function appyThen() {
			then.apply(obj, arguments);
		};
	}
	function safelyResolveThenable(self, thenable) {
		var called = false;
		function onError(value) {
			if (called) return;
			called = true;
			handlers.reject(self, value);
		}
		function onSuccess(value) {
			if (called) return;
			called = true;
			handlers.resolve(self, value);
		}
		function tryToUnwrap() {
			thenable(onSuccess, onError);
		}
		var result = tryCatch(tryToUnwrap);
		if (result.status === "error") onError(result.value);
	}
	function tryCatch(func, value) {
		var out = {};
		try {
			out.value = func(value);
			out.status = "success";
		} catch (e) {
			out.status = "error";
			out.value = e;
		}
		return out;
	}
	Promise.resolve = resolve;
	function resolve(value) {
		if (value instanceof this) return value;
		return handlers.resolve(new this(INTERNAL), value);
	}
	Promise.reject = reject;
	function reject(reason) {
		var promise = new this(INTERNAL);
		return handlers.reject(promise, reason);
	}
	Promise.all = all;
	function all(iterable) {
		var self = this;
		if (Object.prototype.toString.call(iterable) !== "[object Array]") return this.reject(/* @__PURE__ */ new TypeError("must be an array"));
		var len = iterable.length;
		var called = false;
		if (!len) return this.resolve([]);
		var values = new Array(len);
		var resolved = 0;
		var i = -1;
		var promise = new this(INTERNAL);
		while (++i < len) allResolver(iterable[i], i);
		return promise;
		function allResolver(value, i) {
			self.resolve(value).then(resolveFromAll, function(error) {
				if (!called) {
					called = true;
					handlers.reject(promise, error);
				}
			});
			function resolveFromAll(outValue) {
				values[i] = outValue;
				if (++resolved === len && !called) {
					called = true;
					handlers.resolve(promise, values);
				}
			}
		}
	}
	Promise.race = race;
	function race(iterable) {
		var self = this;
		if (Object.prototype.toString.call(iterable) !== "[object Array]") return this.reject(/* @__PURE__ */ new TypeError("must be an array"));
		var len = iterable.length;
		var called = false;
		if (!len) return this.resolve([]);
		var i = -1;
		var promise = new this(INTERNAL);
		while (++i < len) resolver(iterable[i]);
		return promise;
		function resolver(value) {
			self.resolve(value).then(function(response) {
				if (!called) {
					called = true;
					handlers.resolve(promise, response);
				}
			}, function(error) {
				if (!called) {
					called = true;
					handlers.reject(promise, error);
				}
			});
		}
	}
}));
// node_modules/jszip/lib/external.js
var require_external = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var ES6Promise = null;
	if (typeof Promise !== "undefined") ES6Promise = Promise;
	else ES6Promise = require_lib$1();
	/**
	* Let the user use/change some implementations.
	*/
	module.exports = { Promise: ES6Promise };
}));
// node_modules/setimmediate/setImmediate.js
var require_setImmediate = /* @__PURE__ */ __commonJSMin((() => {
	(function(global, undefined) {
		"use strict";
		if (global.setImmediate) return;
		var nextHandle = 1;
		var tasksByHandle = {};
		var currentlyRunningATask = false;
		var doc = global.document;
		var registerImmediate;
		function setImmediate(callback) {
			if (typeof callback !== "function") callback = new Function("" + callback);
			var args = new Array(arguments.length - 1);
			for (var i = 0; i < args.length; i++) args[i] = arguments[i + 1];
			tasksByHandle[nextHandle] = {
				callback,
				args
			};
			registerImmediate(nextHandle);
			return nextHandle++;
		}
		function clearImmediate(handle) {
			delete tasksByHandle[handle];
		}
		function run(task) {
			var callback = task.callback;
			var args = task.args;
			switch (args.length) {
				case 0:
					callback();
					break;
				case 1:
					callback(args[0]);
					break;
				case 2:
					callback(args[0], args[1]);
					break;
				case 3:
					callback(args[0], args[1], args[2]);
					break;
				default: callback.apply(undefined, args);
			}
		}
		function runIfPresent(handle) {
			if (currentlyRunningATask) setTimeout(runIfPresent, 0, handle);
			else {
				var task = tasksByHandle[handle];
				if (task) {
					currentlyRunningATask = true;
					try {
						run(task);
					} finally {
						clearImmediate(handle);
						currentlyRunningATask = false;
					}
				}
			}
		}
		function installNextTickImplementation() {
			registerImmediate = function(handle) {
				process.nextTick(function() {
					runIfPresent(handle);
				});
			};
		}
		function canUsePostMessage() {
			if (global.postMessage && !global.importScripts) {
				var postMessageIsAsynchronous = true;
				var oldOnMessage = global.onmessage;
				global.onmessage = function() {
					postMessageIsAsynchronous = false;
				};
				global.postMessage("", "*");
				global.onmessage = oldOnMessage;
				return postMessageIsAsynchronous;
			}
		}
		function installPostMessageImplementation() {
			var messagePrefix = "setImmediate$" + Math.random() + "$";
			var onGlobalMessage = function(event) {
				if (event.source === global && typeof event.data === "string" && event.data.indexOf(messagePrefix) === 0) runIfPresent(+event.data.slice(messagePrefix.length));
			};
			if (global.addEventListener) global.addEventListener("message", onGlobalMessage, false);
			else global.attachEvent("onmessage", onGlobalMessage);
			registerImmediate = function(handle) {
				global.postMessage(messagePrefix + handle, "*");
			};
		}
		function installMessageChannelImplementation() {
			var channel = new MessageChannel();
			channel.port1.onmessage = function(event) {
				var handle = event.data;
				runIfPresent(handle);
			};
			registerImmediate = function(handle) {
				channel.port2.postMessage(handle);
			};
		}
		function installReadyStateChangeImplementation() {
			var html = doc.documentElement;
			registerImmediate = function(handle) {
				var script = doc.createElement("script");
				script.onreadystatechange = function() {
					runIfPresent(handle);
					script.onreadystatechange = null;
					html.removeChild(script);
					script = null;
				};
				html.appendChild(script);
			};
		}
		function installSetTimeoutImplementation() {
			registerImmediate = function(handle) {
				setTimeout(runIfPresent, 0, handle);
			};
		}
		var attachTo = Object.getPrototypeOf && Object.getPrototypeOf(global);
		attachTo = attachTo && attachTo.setTimeout ? attachTo : global;
		if ({}.toString.call(global.process) === "[object process]") installNextTickImplementation();
		else if (canUsePostMessage()) installPostMessageImplementation();
		else if (global.MessageChannel) installMessageChannelImplementation();
		else if (doc && "onreadystatechange" in doc.createElement("script")) installReadyStateChangeImplementation();
		else installSetTimeoutImplementation();
		attachTo.setImmediate = setImmediate;
		attachTo.clearImmediate = clearImmediate;
	})(typeof self === "undefined" ? typeof global === "undefined" ? void 0 : global : self);
}));
// node_modules/jszip/lib/utils.js
var require_utils = /* @__PURE__ */ __commonJSMin(((exports) => {
	var support = require_support();
	var base64 = require_base64();
	var nodejsUtils = require_nodejsUtils();
	var external = require_external();
	require_setImmediate();
	/**
	* Convert a string that pass as a "binary string": it should represent a byte
	* array but may have > 255 char codes. Be sure to take only the first byte
	* and returns the byte array.
	* @param {String} str the string to transform.
	* @return {Array|Uint8Array} the string in a binary format.
	*/
	function string2binary(str) {
		var result = null;
		if (support.uint8array) result = new Uint8Array(str.length);
		else result = new Array(str.length);
		return stringToArrayLike(str, result);
	}
	/**
	* Create a new blob with the given content and the given type.
	* @param {String|ArrayBuffer} part the content to put in the blob. DO NOT use
	* an Uint8Array because the stock browser of android 4 won't accept it (it
	* will be silently converted to a string, "[object Uint8Array]").
	*
	* Use only ONE part to build the blob to avoid a memory leak in IE11 / Edge:
	* when a large amount of Array is used to create the Blob, the amount of
	* memory consumed is nearly 100 times the original data amount.
	*
	* @param {String} type the mime type of the blob.
	* @return {Blob} the created blob.
	*/
	exports.newBlob = function(part, type) {
		exports.checkSupport("blob");
		try {
			return new Blob([part], { type });
		} catch (e) {
			try {
				var builder = new (self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder)();
				builder.append(part);
				return builder.getBlob(type);
			} catch (e) {
				throw new Error("Bug : can't construct the Blob.");
			}
		}
	};
	/**
	* The identity function.
	* @param {Object} input the input.
	* @return {Object} the same input.
	*/
	function identity(input) {
		return input;
	}
	/**
	* Fill in an array with a string.
	* @param {String} str the string to use.
	* @param {Array|ArrayBuffer|Uint8Array|Buffer} array the array to fill in (will be mutated).
	* @return {Array|ArrayBuffer|Uint8Array|Buffer} the updated array.
	*/
	function stringToArrayLike(str, array) {
		for (var i = 0; i < str.length; ++i) array[i] = str.charCodeAt(i) & 255;
		return array;
	}
	/**
	* An helper for the function arrayLikeToString.
	* This contains static information and functions that
	* can be optimized by the browser JIT compiler.
	*/
	var arrayToStringHelper = {
		/**
		* Transform an array of int into a string, chunk by chunk.
		* See the performances notes on arrayLikeToString.
		* @param {Array|ArrayBuffer|Uint8Array|Buffer} array the array to transform.
		* @param {String} type the type of the array.
		* @param {Integer} chunk the chunk size.
		* @return {String} the resulting string.
		* @throws Error if the chunk is too big for the stack.
		*/
		stringifyByChunk: function(array, type, chunk) {
			var result = [], k = 0, len = array.length;
			if (len <= chunk) return String.fromCharCode.apply(null, array);
			while (k < len) {
				if (type === "array" || type === "nodebuffer") result.push(String.fromCharCode.apply(null, array.slice(k, Math.min(k + chunk, len))));
				else result.push(String.fromCharCode.apply(null, array.subarray(k, Math.min(k + chunk, len))));
				k += chunk;
			}
			return result.join("");
		},
		/**
		* Call String.fromCharCode on every item in the array.
		* This is the naive implementation, which generate A LOT of intermediate string.
		* This should be used when everything else fail.
		* @param {Array|ArrayBuffer|Uint8Array|Buffer} array the array to transform.
		* @return {String} the result.
		*/
		stringifyByChar: function(array) {
			var resultStr = "";
			for (var i = 0; i < array.length; i++) resultStr += String.fromCharCode(array[i]);
			return resultStr;
		},
		applyCanBeUsed: {
			/**
			* true if the browser accepts to use String.fromCharCode on Uint8Array
			*/
			uint8array: (function() {
				try {
					return support.uint8array && String.fromCharCode.apply(null, /* @__PURE__ */ new Uint8Array(1)).length === 1;
				} catch (e) {
					return false;
				}
			})(),
			/**
			* true if the browser accepts to use String.fromCharCode on nodejs Buffer.
			*/
			nodebuffer: (function() {
				try {
					return support.nodebuffer && String.fromCharCode.apply(null, nodejsUtils.allocBuffer(1)).length === 1;
				} catch (e) {
					return false;
				}
			})()
		}
	};
	/**
	* Transform an array-like object to a string.
	* @param {Array|ArrayBuffer|Uint8Array|Buffer} array the array to transform.
	* @return {String} the result.
	*/
	function arrayLikeToString(array) {
		var chunk = 65536, type = exports.getTypeOf(array), canUseApply = true;
		if (type === "uint8array") canUseApply = arrayToStringHelper.applyCanBeUsed.uint8array;
		else if (type === "nodebuffer") canUseApply = arrayToStringHelper.applyCanBeUsed.nodebuffer;
		if (canUseApply) while (chunk > 1) try {
			return arrayToStringHelper.stringifyByChunk(array, type, chunk);
		} catch (e) {
			chunk = Math.floor(chunk / 2);
		}
		return arrayToStringHelper.stringifyByChar(array);
	}
	exports.applyFromCharCode = arrayLikeToString;
	/**
	* Copy the data from an array-like to an other array-like.
	* @param {Array|ArrayBuffer|Uint8Array|Buffer} arrayFrom the origin array.
	* @param {Array|ArrayBuffer|Uint8Array|Buffer} arrayTo the destination array which will be mutated.
	* @return {Array|ArrayBuffer|Uint8Array|Buffer} the updated destination array.
	*/
	function arrayLikeToArrayLike(arrayFrom, arrayTo) {
		for (var i = 0; i < arrayFrom.length; i++) arrayTo[i] = arrayFrom[i];
		return arrayTo;
	}
	var transform = {};
	transform["string"] = {
		"string": identity,
		"array": function(input) {
			return stringToArrayLike(input, new Array(input.length));
		},
		"arraybuffer": function(input) {
			return transform["string"]["uint8array"](input).buffer;
		},
		"uint8array": function(input) {
			return stringToArrayLike(input, new Uint8Array(input.length));
		},
		"nodebuffer": function(input) {
			return stringToArrayLike(input, nodejsUtils.allocBuffer(input.length));
		}
	};
	transform["array"] = {
		"string": arrayLikeToString,
		"array": identity,
		"arraybuffer": function(input) {
			return new Uint8Array(input).buffer;
		},
		"uint8array": function(input) {
			return new Uint8Array(input);
		},
		"nodebuffer": function(input) {
			return nodejsUtils.newBufferFrom(input);
		}
	};
	transform["arraybuffer"] = {
		"string": function(input) {
			return arrayLikeToString(new Uint8Array(input));
		},
		"array": function(input) {
			return arrayLikeToArrayLike(new Uint8Array(input), new Array(input.byteLength));
		},
		"arraybuffer": identity,
		"uint8array": function(input) {
			return new Uint8Array(input);
		},
		"nodebuffer": function(input) {
			return nodejsUtils.newBufferFrom(new Uint8Array(input));
		}
	};
	transform["uint8array"] = {
		"string": arrayLikeToString,
		"array": function(input) {
			return arrayLikeToArrayLike(input, new Array(input.length));
		},
		"arraybuffer": function(input) {
			return input.buffer;
		},
		"uint8array": identity,
		"nodebuffer": function(input) {
			return nodejsUtils.newBufferFrom(input);
		}
	};
	transform["nodebuffer"] = {
		"string": arrayLikeToString,
		"array": function(input) {
			return arrayLikeToArrayLike(input, new Array(input.length));
		},
		"arraybuffer": function(input) {
			return transform["nodebuffer"]["uint8array"](input).buffer;
		},
		"uint8array": function(input) {
			return arrayLikeToArrayLike(input, new Uint8Array(input.length));
		},
		"nodebuffer": identity
	};
	/**
	* Transform an input into any type.
	* The supported output type are : string, array, uint8array, arraybuffer, nodebuffer.
	* If no output type is specified, the unmodified input will be returned.
	* @param {String} outputType the output type.
	* @param {String|Array|ArrayBuffer|Uint8Array|Buffer} input the input to convert.
	* @throws {Error} an Error if the browser doesn't support the requested output type.
	*/
	exports.transformTo = function(outputType, input) {
		if (!input) input = "";
		if (!outputType) return input;
		exports.checkSupport(outputType);
		return transform[exports.getTypeOf(input)][outputType](input);
	};
	/**
	* Resolve all relative path components, "." and "..", in a path. If these relative components
	* traverse above the root then the resulting path will only contain the final path component.
	*
	* All empty components, e.g. "//", are removed.
	* @param {string} path A path with / or \ separators
	* @returns {string} The path with all relative path components resolved.
	*/
	exports.resolve = function(path) {
		var parts = path.split("/");
		var result = [];
		for (var index = 0; index < parts.length; index++) {
			var part = parts[index];
			if (part === "." || part === "" && index !== 0 && index !== parts.length - 1) continue;
			else if (part === "..") result.pop();
			else result.push(part);
		}
		return result.join("/");
	};
	/**
	* Return the type of the input.
	* The type will be in a format valid for JSZip.utils.transformTo : string, array, uint8array, arraybuffer.
	* @param {Object} input the input to identify.
	* @return {String} the (lowercase) type of the input.
	*/
	exports.getTypeOf = function(input) {
		if (typeof input === "string") return "string";
		var proto = Object.prototype.toString.call(input);
		if (proto === "[object Array]") return "array";
		if (support.nodebuffer && nodejsUtils.isBuffer(input)) return "nodebuffer";
		if (support.uint8array && proto === "[object Uint8Array]") return "uint8array";
		if (support.arraybuffer && proto === "[object ArrayBuffer]") return "arraybuffer";
	};
	/**
	* Throw an exception if the type is not supported.
	* @param {String} type the type to check.
	* @throws {Error} an Error if the browser doesn't support the requested type.
	*/
	exports.checkSupport = function(type) {
		if (!support[type.toLowerCase()]) throw new Error(type + " is not supported by this platform");
	};
	exports.MAX_VALUE_16BITS = 65535;
	exports.MAX_VALUE_32BITS = -1;
	/**
	* Prettify a string read as binary.
	* @param {string} str the string to prettify.
	* @return {string} a pretty string.
	*/
	exports.pretty = function(str) {
		var res = "", code, i = 0;
		for (; i < (str || "").length; i++) {
			code = str.charCodeAt(i);
			res += "\\x" + (code < 16 ? "0" : "") + code.toString(16).toUpperCase();
		}
		return res;
	};
	/**
	* Defer the call of a function.
	* @param {Function} callback the function to call asynchronously.
	* @param {Array} args the arguments to give to the callback.
	*/
	exports.delay = function(callback, args, self) {
		setImmediate(function() {
			callback.apply(self || null, args || []);
		});
	};
	/**
	* Extends a prototype with an other, without calling a constructor with
	* side effects. Inspired by nodejs' `utils.inherits`
	* @param {Function} ctor the constructor to augment
	* @param {Function} superCtor the parent constructor to use
	*/
	exports.inherits = function(ctor, superCtor) {
		var Obj = function() {};
		Obj.prototype = superCtor.prototype;
		ctor.prototype = new Obj();
	};
	/**
	* Merge the objects passed as parameters into a new one.
	* @private
	* @param {...Object} var_args All objects to merge.
	* @return {Object} a new object with the data of the others.
	*/
	exports.extend = function() {
		var result = {}, i = 0, attr;
		for (; i < arguments.length; i++) for (attr in arguments[i]) if (Object.prototype.hasOwnProperty.call(arguments[i], attr) && typeof result[attr] === "undefined") result[attr] = arguments[i][attr];
		return result;
	};
	/**
	* Transform arbitrary content into a Promise.
	* @param {String} name a name for the content being processed.
	* @param {Object} inputData the content to process.
	* @param {Boolean} isBinary true if the content is not an unicode string
	* @param {Boolean} isOptimizedBinaryString true if the string content only has one byte per character.
	* @param {Boolean} isBase64 true if the string content is encoded with base64.
	* @return {Promise} a promise in a format usable by JSZip.
	*/
	exports.prepareContent = function(name, inputData, isBinary, isOptimizedBinaryString, isBase64) {
		return external.Promise.resolve(inputData).then(function(data) {
			if (support.blob && (data instanceof Blob || ["[object File]", "[object Blob]"].indexOf(Object.prototype.toString.call(data)) !== -1)) {
				if (typeof Blob.prototype.arrayBuffer !== "undefined") return data.arrayBuffer();
				else if (typeof FileReader !== "undefined") return new external.Promise(function(resolve, reject) {
					var reader = new FileReader();
					reader.onload = function(e) {
						resolve(e.target.result);
					};
					reader.onerror = function(e) {
						reject(e.target.error);
					};
					reader.readAsArrayBuffer(data);
				});
				else return external.Promise.reject(/* @__PURE__ */ new Error(name + " is a Blob, but we have no way of reading it."));
			}
			return data;
		}).then(function(data) {
			var dataType = exports.getTypeOf(data);
			if (!dataType) return external.Promise.reject(/* @__PURE__ */ new Error("Can't read the data of '" + name + "'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"));
			if (dataType === "arraybuffer") data = exports.transformTo("uint8array", data);
			else if (dataType === "string") {
				if (isBase64) data = base64.decode(data);
				else if (isBinary) {
					if (isOptimizedBinaryString !== true) data = string2binary(data);
				}
			}
			return data;
		});
	};
}));
// node_modules/jszip/lib/stream/GenericWorker.js
var require_GenericWorker = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	/**
	* A worker that does nothing but passing chunks to the next one. This is like
	* a nodejs stream but with some differences. On the good side :
	* - it works on IE 6-9 without any issue / polyfill
	* - it weights less than the full dependencies bundled with browserify
	* - it forwards errors (no need to declare an error handler EVERYWHERE)
	*
	* A chunk is an object with 2 attributes : `meta` and `data`. The former is an
	* object containing anything (`percent` for example), see each worker for more
	* details. The latter is the real data (String, Uint8Array, etc).
	*
	* @constructor
	* @param {String} name the name of the stream (mainly used for debugging purposes)
	*/
	function GenericWorker(name) {
		this.name = name || "default";
		this.streamInfo = {};
		this.generatedError = null;
		this.extraStreamInfo = {};
		this.isPaused = true;
		this.isFinished = false;
		this.isLocked = false;
		this._listeners = {
			"data": [],
			"end": [],
			"error": []
		};
		this.previous = null;
	}
	GenericWorker.prototype = {
		/**
		* Push a chunk to the next workers.
		* @param {Object} chunk the chunk to push
		*/
		push: function(chunk) {
			this.emit("data", chunk);
		},
		/**
		* End the stream.
		* @return {Boolean} true if this call ended the worker, false otherwise.
		*/
		end: function() {
			if (this.isFinished) return false;
			this.flush();
			try {
				this.emit("end");
				this.cleanUp();
				this.isFinished = true;
			} catch (e) {
				this.emit("error", e);
			}
			return true;
		},
		/**
		* End the stream with an error.
		* @param {Error} e the error which caused the premature end.
		* @return {Boolean} true if this call ended the worker with an error, false otherwise.
		*/
		error: function(e) {
			if (this.isFinished) return false;
			if (this.isPaused) this.generatedError = e;
			else {
				this.isFinished = true;
				this.emit("error", e);
				if (this.previous) this.previous.error(e);
				this.cleanUp();
			}
			return true;
		},
		/**
		* Add a callback on an event.
		* @param {String} name the name of the event (data, end, error)
		* @param {Function} listener the function to call when the event is triggered
		* @return {GenericWorker} the current object for chainability
		*/
		on: function(name, listener) {
			this._listeners[name].push(listener);
			return this;
		},
		/**
		* Clean any references when a worker is ending.
		*/
		cleanUp: function() {
			this.streamInfo = this.generatedError = this.extraStreamInfo = null;
			this._listeners = [];
		},
		/**
		* Trigger an event. This will call registered callback with the provided arg.
		* @param {String} name the name of the event (data, end, error)
		* @param {Object} arg the argument to call the callback with.
		*/
		emit: function(name, arg) {
			if (this._listeners[name]) for (var i = 0; i < this._listeners[name].length; i++) this._listeners[name][i].call(this, arg);
		},
		/**
		* Chain a worker with an other.
		* @param {Worker} next the worker receiving events from the current one.
		* @return {worker} the next worker for chainability
		*/
		pipe: function(next) {
			return next.registerPrevious(this);
		},
		/**
		* Same as `pipe` in the other direction.
		* Using an API with `pipe(next)` is very easy.
		* Implementing the API with the point of view of the next one registering
		* a source is easier, see the ZipFileWorker.
		* @param {Worker} previous the previous worker, sending events to this one
		* @return {Worker} the current worker for chainability
		*/
		registerPrevious: function(previous) {
			if (this.isLocked) throw new Error("The stream '" + this + "' has already been used.");
			this.streamInfo = previous.streamInfo;
			this.mergeStreamInfo();
			this.previous = previous;
			var self = this;
			previous.on("data", function(chunk) {
				self.processChunk(chunk);
			});
			previous.on("end", function() {
				self.end();
			});
			previous.on("error", function(e) {
				self.error(e);
			});
			return this;
		},
		/**
		* Pause the stream so it doesn't send events anymore.
		* @return {Boolean} true if this call paused the worker, false otherwise.
		*/
		pause: function() {
			if (this.isPaused || this.isFinished) return false;
			this.isPaused = true;
			if (this.previous) this.previous.pause();
			return true;
		},
		/**
		* Resume a paused stream.
		* @return {Boolean} true if this call resumed the worker, false otherwise.
		*/
		resume: function() {
			if (!this.isPaused || this.isFinished) return false;
			this.isPaused = false;
			var withError = false;
			if (this.generatedError) {
				this.error(this.generatedError);
				withError = true;
			}
			if (this.previous) this.previous.resume();
			return !withError;
		},
		/**
		* Flush any remaining bytes as the stream is ending.
		*/
		flush: function() {},
		/**
		* Process a chunk. This is usually the method overridden.
		* @param {Object} chunk the chunk to process.
		*/
		processChunk: function(chunk) {
			this.push(chunk);
		},
		/**
		* Add a key/value to be added in the workers chain streamInfo once activated.
		* @param {String} key the key to use
		* @param {Object} value the associated value
		* @return {Worker} the current worker for chainability
		*/
		withStreamInfo: function(key, value) {
			this.extraStreamInfo[key] = value;
			this.mergeStreamInfo();
			return this;
		},
		/**
		* Merge this worker's streamInfo into the chain's streamInfo.
		*/
		mergeStreamInfo: function() {
			for (var key in this.extraStreamInfo) {
				if (!Object.prototype.hasOwnProperty.call(this.extraStreamInfo, key)) continue;
				this.streamInfo[key] = this.extraStreamInfo[key];
			}
		},
		/**
		* Lock the stream to prevent further updates on the workers chain.
		* After calling this method, all calls to pipe will fail.
		*/
		lock: function() {
			if (this.isLocked) throw new Error("The stream '" + this + "' has already been used.");
			this.isLocked = true;
			if (this.previous) this.previous.lock();
		},
		/**
		*
		* Pretty print the workers chain.
		*/
		toString: function() {
			var me = "Worker " + this.name;
			if (this.previous) return this.previous + " -> " + me;
			else return me;
		}
	};
	module.exports = GenericWorker;
}));
// node_modules/jszip/lib/utf8.js
var require_utf8 = /* @__PURE__ */ __commonJSMin(((exports) => {
	var utils = require_utils();
	var support = require_support();
	var nodejsUtils = require_nodejsUtils();
	var GenericWorker = require_GenericWorker();
	/**
	* The following functions come from pako, from pako/lib/utils/strings
	* released under the MIT license, see pako https://github.com/nodeca/pako/
	*/
	var _utf8len = new Array(256);
	for (var i = 0; i < 256; i++) _utf8len[i] = i >= 252 ? 6 : i >= 248 ? 5 : i >= 240 ? 4 : i >= 224 ? 3 : i >= 192 ? 2 : 1;
	_utf8len[254] = _utf8len[254] = 1;
	var string2buf = function(str) {
		var buf, c, c2, m_pos, i, str_len = str.length, buf_len = 0;
		for (m_pos = 0; m_pos < str_len; m_pos++) {
			c = str.charCodeAt(m_pos);
			if ((c & 64512) === 55296 && m_pos + 1 < str_len) {
				c2 = str.charCodeAt(m_pos + 1);
				if ((c2 & 64512) === 56320) {
					c = 65536 + (c - 55296 << 10) + (c2 - 56320);
					m_pos++;
				}
			}
			buf_len += c < 128 ? 1 : c < 2048 ? 2 : c < 65536 ? 3 : 4;
		}
		if (support.uint8array) buf = new Uint8Array(buf_len);
		else buf = new Array(buf_len);
		for (i = 0, m_pos = 0; i < buf_len; m_pos++) {
			c = str.charCodeAt(m_pos);
			if ((c & 64512) === 55296 && m_pos + 1 < str_len) {
				c2 = str.charCodeAt(m_pos + 1);
				if ((c2 & 64512) === 56320) {
					c = 65536 + (c - 55296 << 10) + (c2 - 56320);
					m_pos++;
				}
			}
			if (c < 128) buf[i++] = c;
			else if (c < 2048) {
				buf[i++] = 192 | c >>> 6;
				buf[i++] = 128 | c & 63;
			} else if (c < 65536) {
				buf[i++] = 224 | c >>> 12;
				buf[i++] = 128 | c >>> 6 & 63;
				buf[i++] = 128 | c & 63;
			} else {
				buf[i++] = 240 | c >>> 18;
				buf[i++] = 128 | c >>> 12 & 63;
				buf[i++] = 128 | c >>> 6 & 63;
				buf[i++] = 128 | c & 63;
			}
		}
		return buf;
	};
	var utf8border = function(buf, max) {
		var pos;
		max = max || buf.length;
		if (max > buf.length) max = buf.length;
		pos = max - 1;
		while (pos >= 0 && (buf[pos] & 192) === 128) pos--;
		if (pos < 0) return max;
		if (pos === 0) return max;
		return pos + _utf8len[buf[pos]] > max ? pos : max;
	};
	var buf2string = function(buf) {
		var i, out, c, c_len;
		var len = buf.length;
		var utf16buf = new Array(len * 2);
		for (out = 0, i = 0; i < len;) {
			c = buf[i++];
			if (c < 128) {
				utf16buf[out++] = c;
				continue;
			}
			c_len = _utf8len[c];
			if (c_len > 4) {
				utf16buf[out++] = 65533;
				i += c_len - 1;
				continue;
			}
			c &= c_len === 2 ? 31 : c_len === 3 ? 15 : 7;
			while (c_len > 1 && i < len) {
				c = c << 6 | buf[i++] & 63;
				c_len--;
			}
			if (c_len > 1) {
				utf16buf[out++] = 65533;
				continue;
			}
			if (c < 65536) utf16buf[out++] = c;
			else {
				c -= 65536;
				utf16buf[out++] = 55296 | c >> 10 & 1023;
				utf16buf[out++] = 56320 | c & 1023;
			}
		}
		if (utf16buf.length !== out) {
			if (utf16buf.subarray) utf16buf = utf16buf.subarray(0, out);
			else utf16buf.length = out;
		}
		return utils.applyFromCharCode(utf16buf);
	};
	/**
	* Transform a javascript string into an array (typed if possible) of bytes,
	* UTF-8 encoded.
	* @param {String} str the string to encode
	* @return {Array|Uint8Array|Buffer} the UTF-8 encoded string.
	*/
	exports.utf8encode = function utf8encode(str) {
		if (support.nodebuffer) return nodejsUtils.newBufferFrom(str, "utf-8");
		return string2buf(str);
	};
	/**
	* Transform a bytes array (or a representation) representing an UTF-8 encoded
	* string into a javascript string.
	* @param {Array|Uint8Array|Buffer} buf the data de decode
	* @return {String} the decoded string.
	*/
	exports.utf8decode = function utf8decode(buf) {
		if (support.nodebuffer) return utils.transformTo("nodebuffer", buf).toString("utf-8");
		buf = utils.transformTo(support.uint8array ? "uint8array" : "array", buf);
		return buf2string(buf);
	};
	/**
	* A worker to decode utf8 encoded binary chunks into string chunks.
	* @constructor
	*/
	function Utf8DecodeWorker() {
		GenericWorker.call(this, "utf-8 decode");
		this.leftOver = null;
	}
	utils.inherits(Utf8DecodeWorker, GenericWorker);
	/**
	* @see GenericWorker.processChunk
	*/
	Utf8DecodeWorker.prototype.processChunk = function(chunk) {
		var data = utils.transformTo(support.uint8array ? "uint8array" : "array", chunk.data);
		if (this.leftOver && this.leftOver.length) {
			if (support.uint8array) {
				var previousData = data;
				data = new Uint8Array(previousData.length + this.leftOver.length);
				data.set(this.leftOver, 0);
				data.set(previousData, this.leftOver.length);
			} else data = this.leftOver.concat(data);
			this.leftOver = null;
		}
		var nextBoundary = utf8border(data);
		var usableData = data;
		if (nextBoundary !== data.length) {
			if (support.uint8array) {
				usableData = data.subarray(0, nextBoundary);
				this.leftOver = data.subarray(nextBoundary, data.length);
			} else {
				usableData = data.slice(0, nextBoundary);
				this.leftOver = data.slice(nextBoundary, data.length);
			}
		}
		this.push({
			data: exports.utf8decode(usableData),
			meta: chunk.meta
		});
	};
	/**
	* @see GenericWorker.flush
	*/
	Utf8DecodeWorker.prototype.flush = function() {
		if (this.leftOver && this.leftOver.length) {
			this.push({
				data: exports.utf8decode(this.leftOver),
				meta: {}
			});
			this.leftOver = null;
		}
	};
	exports.Utf8DecodeWorker = Utf8DecodeWorker;
	/**
	* A worker to endcode string chunks into utf8 encoded binary chunks.
	* @constructor
	*/
	function Utf8EncodeWorker() {
		GenericWorker.call(this, "utf-8 encode");
	}
	utils.inherits(Utf8EncodeWorker, GenericWorker);
	/**
	* @see GenericWorker.processChunk
	*/
	Utf8EncodeWorker.prototype.processChunk = function(chunk) {
		this.push({
			data: exports.utf8encode(chunk.data),
			meta: chunk.meta
		});
	};
	exports.Utf8EncodeWorker = Utf8EncodeWorker;
}));
// node_modules/jszip/lib/stream/ConvertWorker.js
var require_ConvertWorker = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var GenericWorker = require_GenericWorker();
	var utils = require_utils();
	/**
	* A worker which convert chunks to a specified type.
	* @constructor
	* @param {String} destType the destination type.
	*/
	function ConvertWorker(destType) {
		GenericWorker.call(this, "ConvertWorker to " + destType);
		this.destType = destType;
	}
	utils.inherits(ConvertWorker, GenericWorker);
	/**
	* @see GenericWorker.processChunk
	*/
	ConvertWorker.prototype.processChunk = function(chunk) {
		this.push({
			data: utils.transformTo(this.destType, chunk.data),
			meta: chunk.meta
		});
	};
	module.exports = ConvertWorker;
}));
// node_modules/jszip/lib/nodejs/NodejsStreamOutputAdapter.js
var require_NodejsStreamOutputAdapter = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Readable = require_readable().Readable;
	require_utils().inherits(NodejsStreamOutputAdapter, Readable);
	/**
	* A nodejs stream using a worker as source.
	* @see the SourceWrapper in http://nodejs.org/api/stream.html
	* @constructor
	* @param {StreamHelper} helper the helper wrapping the worker
	* @param {Object} options the nodejs stream options
	* @param {Function} updateCb the update callback.
	*/
	function NodejsStreamOutputAdapter(helper, options, updateCb) {
		Readable.call(this, options);
		this._helper = helper;
		var self = this;
		helper.on("data", function(data, meta) {
			if (!self.push(data)) self._helper.pause();
			if (updateCb) updateCb(meta);
		}).on("error", function(e) {
			self.emit("error", e);
		}).on("end", function() {
			self.push(null);
		});
	}
	NodejsStreamOutputAdapter.prototype._read = function() {
		this._helper.resume();
	};
	module.exports = NodejsStreamOutputAdapter;
}));
// node_modules/jszip/lib/stream/StreamHelper.js
var require_StreamHelper = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var utils = require_utils();
	var ConvertWorker = require_ConvertWorker();
	var GenericWorker = require_GenericWorker();
	var base64 = require_base64();
	var support = require_support();
	var external = require_external();
	var NodejsStreamOutputAdapter = null;
	if (support.nodestream) try {
		NodejsStreamOutputAdapter = require_NodejsStreamOutputAdapter();
	} catch (e) {}
	/**
	* Apply the final transformation of the data. If the user wants a Blob for
	* example, it's easier to work with an U8intArray and finally do the
	* ArrayBuffer/Blob conversion.
	* @param {String} type the name of the final type
	* @param {String|Uint8Array|Buffer} content the content to transform
	* @param {String} mimeType the mime type of the content, if applicable.
	* @return {String|Uint8Array|ArrayBuffer|Buffer|Blob} the content in the right format.
	*/
	function transformZipOutput(type, content, mimeType) {
		switch (type) {
			case "blob": return utils.newBlob(utils.transformTo("arraybuffer", content), mimeType);
			case "base64": return base64.encode(content);
			default: return utils.transformTo(type, content);
		}
	}
	/**
	* Concatenate an array of data of the given type.
	* @param {String} type the type of the data in the given array.
	* @param {Array} dataArray the array containing the data chunks to concatenate
	* @return {String|Uint8Array|Buffer} the concatenated data
	* @throws Error if the asked type is unsupported
	*/
	function concat(type, dataArray) {
		var i, index = 0, res = null, totalLength = 0;
		for (i = 0; i < dataArray.length; i++) totalLength += dataArray[i].length;
		switch (type) {
			case "string": return dataArray.join("");
			case "array": return Array.prototype.concat.apply([], dataArray);
			case "uint8array":
				res = new Uint8Array(totalLength);
				for (i = 0; i < dataArray.length; i++) {
					res.set(dataArray[i], index);
					index += dataArray[i].length;
				}
				return res;
			case "nodebuffer": return Buffer.concat(dataArray);
			default: throw new Error("concat : unsupported type '" + type + "'");
		}
	}
	/**
	* Listen a StreamHelper, accumulate its content and concatenate it into a
	* complete block.
	* @param {StreamHelper} helper the helper to use.
	* @param {Function} updateCallback a callback called on each update. Called
	* with one arg :
	* - the metadata linked to the update received.
	* @return Promise the promise for the accumulation.
	*/
	function accumulate(helper, updateCallback) {
		return new external.Promise(function(resolve, reject) {
			var dataArray = [];
			var chunkType = helper._internalType, resultType = helper._outputType, mimeType = helper._mimeType;
			helper.on("data", function(data, meta) {
				dataArray.push(data);
				if (updateCallback) updateCallback(meta);
			}).on("error", function(err) {
				dataArray = [];
				reject(err);
			}).on("end", function() {
				try {
					resolve(transformZipOutput(resultType, concat(chunkType, dataArray), mimeType));
				} catch (e) {
					reject(e);
				}
				dataArray = [];
			}).resume();
		});
	}
	/**
	* An helper to easily use workers outside of JSZip.
	* @constructor
	* @param {Worker} worker the worker to wrap
	* @param {String} outputType the type of data expected by the use
	* @param {String} mimeType the mime type of the content, if applicable.
	*/
	function StreamHelper(worker, outputType, mimeType) {
		var internalType = outputType;
		switch (outputType) {
			case "blob":
			case "arraybuffer":
				internalType = "uint8array";
				break;
			case "base64": internalType = "string";
		}
		try {
			this._internalType = internalType;
			this._outputType = outputType;
			this._mimeType = mimeType;
			utils.checkSupport(internalType);
			this._worker = worker.pipe(new ConvertWorker(internalType));
			worker.lock();
		} catch (e) {
			this._worker = new GenericWorker("error");
			this._worker.error(e);
		}
	}
	StreamHelper.prototype = {
		/**
		* Listen a StreamHelper, accumulate its content and concatenate it into a
		* complete block.
		* @param {Function} updateCb the update callback.
		* @return Promise the promise for the accumulation.
		*/
		accumulate: function(updateCb) {
			return accumulate(this, updateCb);
		},
		/**
		* Add a listener on an event triggered on a stream.
		* @param {String} evt the name of the event
		* @param {Function} fn the listener
		* @return {StreamHelper} the current helper.
		*/
		on: function(evt, fn) {
			var self = this;
			if (evt === "data") this._worker.on(evt, function(chunk) {
				fn.call(self, chunk.data, chunk.meta);
			});
			else this._worker.on(evt, function() {
				utils.delay(fn, arguments, self);
			});
			return this;
		},
		/**
		* Resume the flow of chunks.
		* @return {StreamHelper} the current helper.
		*/
		resume: function() {
			utils.delay(this._worker.resume, [], this._worker);
			return this;
		},
		/**
		* Pause the flow of chunks.
		* @return {StreamHelper} the current helper.
		*/
		pause: function() {
			this._worker.pause();
			return this;
		},
		/**
		* Return a nodejs stream for this helper.
		* @param {Function} updateCb the update callback.
		* @return {NodejsStreamOutputAdapter} the nodejs stream.
		*/
		toNodejsStream: function(updateCb) {
			utils.checkSupport("nodestream");
			if (this._outputType !== "nodebuffer") throw new Error(this._outputType + " is not supported by this method");
			return new NodejsStreamOutputAdapter(this, { objectMode: this._outputType !== "nodebuffer" }, updateCb);
		}
	};
	module.exports = StreamHelper;
}));
// node_modules/jszip/lib/defaults.js
var require_defaults = /* @__PURE__ */ __commonJSMin(((exports) => {
	exports.base64 = false;
	exports.binary = false;
	exports.dir = false;
	exports.createFolders = true;
	exports.date = null;
	exports.compression = null;
	exports.compressionOptions = null;
	exports.comment = null;
	exports.unixPermissions = null;
	exports.dosPermissions = null;
}));
// node_modules/jszip/lib/stream/DataWorker.js
var require_DataWorker = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var utils = require_utils();
	var GenericWorker = require_GenericWorker();
	var DEFAULT_BLOCK_SIZE = 16384;
	/**
	* A worker that reads a content and emits chunks.
	* @constructor
	* @param {Promise} dataP the promise of the data to split
	*/
	function DataWorker(dataP) {
		GenericWorker.call(this, "DataWorker");
		var self = this;
		this.dataIsReady = false;
		this.index = 0;
		this.max = 0;
		this.data = null;
		this.type = "";
		this._tickScheduled = false;
		dataP.then(function(data) {
			self.dataIsReady = true;
			self.data = data;
			self.max = data && data.length || 0;
			self.type = utils.getTypeOf(data);
			if (!self.isPaused) self._tickAndRepeat();
		}, function(e) {
			self.error(e);
		});
	}
	utils.inherits(DataWorker, GenericWorker);
	/**
	* @see GenericWorker.cleanUp
	*/
	DataWorker.prototype.cleanUp = function() {
		GenericWorker.prototype.cleanUp.call(this);
		this.data = null;
	};
	/**
	* @see GenericWorker.resume
	*/
	DataWorker.prototype.resume = function() {
		if (!GenericWorker.prototype.resume.call(this)) return false;
		if (!this._tickScheduled && this.dataIsReady) {
			this._tickScheduled = true;
			utils.delay(this._tickAndRepeat, [], this);
		}
		return true;
	};
	/**
	* Trigger a tick a schedule an other call to this function.
	*/
	DataWorker.prototype._tickAndRepeat = function() {
		this._tickScheduled = false;
		if (this.isPaused || this.isFinished) return;
		this._tick();
		if (!this.isFinished) {
			utils.delay(this._tickAndRepeat, [], this);
			this._tickScheduled = true;
		}
	};
	/**
	* Read and push a chunk.
	*/
	DataWorker.prototype._tick = function() {
		if (this.isPaused || this.isFinished) return false;
		var size = DEFAULT_BLOCK_SIZE;
		var data = null, nextIndex = Math.min(this.max, this.index + size);
		if (this.index >= this.max) return this.end();
		else {
			switch (this.type) {
				case "string":
					data = this.data.substring(this.index, nextIndex);
					break;
				case "uint8array":
					data = this.data.subarray(this.index, nextIndex);
					break;
				case "array":
				case "nodebuffer": data = this.data.slice(this.index, nextIndex);
			}
			this.index = nextIndex;
			return this.push({
				data,
				meta: { percent: this.max ? this.index / this.max * 100 : 0 }
			});
		}
	};
	module.exports = DataWorker;
}));
// node_modules/jszip/lib/crc32.js
var require_crc32$1 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var utils = require_utils();
	/**
	* The following functions come from pako, from pako/lib/zlib/crc32.js
	* released under the MIT license, see pako https://github.com/nodeca/pako/
	*/
	function makeTable() {
		var c, table = [];
		for (var n = 0; n < 256; n++) {
			c = n;
			for (var k = 0; k < 8; k++) c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
			table[n] = c;
		}
		return table;
	}
	var crcTable = makeTable();
	function crc32(crc, buf, len, pos) {
		var t = crcTable, end = pos + len;
		crc = crc ^ -1;
		for (var i = pos; i < end; i++) crc = crc >>> 8 ^ t[(crc ^ buf[i]) & 255];
		return crc ^ -1;
	}
	/**
	* Compute the crc32 of a string.
	* This is almost the same as the function crc32, but for strings. Using the
	* same function for the two use cases leads to horrible performances.
	* @param {Number} crc the starting value of the crc.
	* @param {String} str the string to use.
	* @param {Number} len the length of the string.
	* @param {Number} pos the starting position for the crc32 computation.
	* @return {Number} the computed crc32.
	*/
	function crc32str(crc, str, len, pos) {
		var t = crcTable, end = pos + len;
		crc = crc ^ -1;
		for (var i = pos; i < end; i++) crc = crc >>> 8 ^ t[(crc ^ str.charCodeAt(i)) & 255];
		return crc ^ -1;
	}
	module.exports = function crc32wrapper(input, crc) {
		if (typeof input === "undefined" || !input.length) return 0;
		if (utils.getTypeOf(input) !== "string") return crc32(crc | 0, input, input.length, 0);
		else return crc32str(crc | 0, input, input.length, 0);
	};
}));
// node_modules/jszip/lib/stream/Crc32Probe.js
var require_Crc32Probe = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var GenericWorker = require_GenericWorker();
	var crc32 = require_crc32$1();
	var utils = require_utils();
	/**
	* A worker which calculate the crc32 of the data flowing through.
	* @constructor
	*/
	function Crc32Probe() {
		GenericWorker.call(this, "Crc32Probe");
		this.withStreamInfo("crc32", 0);
	}
	utils.inherits(Crc32Probe, GenericWorker);
	/**
	* @see GenericWorker.processChunk
	*/
	Crc32Probe.prototype.processChunk = function(chunk) {
		this.streamInfo.crc32 = crc32(chunk.data, this.streamInfo.crc32 || 0);
		this.push(chunk);
	};
	module.exports = Crc32Probe;
}));
// node_modules/jszip/lib/stream/DataLengthProbe.js
var require_DataLengthProbe = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var utils = require_utils();
	var GenericWorker = require_GenericWorker();
	/**
	* A worker which calculate the total length of the data flowing through.
	* @constructor
	* @param {String} propName the name used to expose the length
	*/
	function DataLengthProbe(propName) {
		GenericWorker.call(this, "DataLengthProbe for " + propName);
		this.propName = propName;
		this.withStreamInfo(propName, 0);
	}
	utils.inherits(DataLengthProbe, GenericWorker);
	/**
	* @see GenericWorker.processChunk
	*/
	DataLengthProbe.prototype.processChunk = function(chunk) {
		if (chunk) {
			var length = this.streamInfo[this.propName] || 0;
			this.streamInfo[this.propName] = length + chunk.data.length;
		}
		GenericWorker.prototype.processChunk.call(this, chunk);
	};
	module.exports = DataLengthProbe;
}));
// node_modules/jszip/lib/compressedObject.js
var require_compressedObject = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var external = require_external();
	var DataWorker = require_DataWorker();
	var Crc32Probe = require_Crc32Probe();
	var DataLengthProbe = require_DataLengthProbe();
	/**
	* Represent a compressed object, with everything needed to decompress it.
	* @constructor
	* @param {number} compressedSize the size of the data compressed.
	* @param {number} uncompressedSize the size of the data after decompression.
	* @param {number} crc32 the crc32 of the decompressed file.
	* @param {object} compression the type of compression, see lib/compressions.js.
	* @param {String|ArrayBuffer|Uint8Array|Buffer} data the compressed data.
	*/
	function CompressedObject(compressedSize, uncompressedSize, crc32, compression, data) {
		this.compressedSize = compressedSize;
		this.uncompressedSize = uncompressedSize;
		this.crc32 = crc32;
		this.compression = compression;
		this.compressedContent = data;
	}
	CompressedObject.prototype = {
		/**
		* Create a worker to get the uncompressed content.
		* @return {GenericWorker} the worker.
		*/
		getContentWorker: function() {
			var worker = new DataWorker(external.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new DataLengthProbe("data_length"));
			var that = this;
			worker.on("end", function() {
				if (this.streamInfo["data_length"] !== that.uncompressedSize) throw new Error("Bug : uncompressed data size mismatch");
			});
			return worker;
		},
		/**
		* Create a worker to get the compressed content.
		* @return {GenericWorker} the worker.
		*/
		getCompressedWorker: function() {
			return new DataWorker(external.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize", this.compressedSize).withStreamInfo("uncompressedSize", this.uncompressedSize).withStreamInfo("crc32", this.crc32).withStreamInfo("compression", this.compression);
		}
	};
	/**
	* Chain the given worker with other workers to compress the content with the
	* given compression.
	* @param {GenericWorker} uncompressedWorker the worker to pipe.
	* @param {Object} compression the compression object.
	* @param {Object} compressionOptions the options to use when compressing.
	* @return {GenericWorker} the new worker compressing the content.
	*/
	CompressedObject.createWorkerFrom = function(uncompressedWorker, compression, compressionOptions) {
		return uncompressedWorker.pipe(new Crc32Probe()).pipe(new DataLengthProbe("uncompressedSize")).pipe(compression.compressWorker(compressionOptions)).pipe(new DataLengthProbe("compressedSize")).withStreamInfo("compression", compression);
	};
	module.exports = CompressedObject;
}));
// node_modules/jszip/lib/zipObject.js
var require_zipObject = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var StreamHelper = require_StreamHelper();
	var DataWorker = require_DataWorker();
	var utf8 = require_utf8();
	var CompressedObject = require_compressedObject();
	var GenericWorker = require_GenericWorker();
	/**
	* A simple object representing a file in the zip file.
	* @constructor
	* @param {string} name the name of the file
	* @param {String|ArrayBuffer|Uint8Array|Buffer} data the data
	* @param {Object} options the options of the file
	*/
	var ZipObject = function(name, data, options) {
		this.name = name;
		this.dir = options.dir;
		this.date = options.date;
		this.comment = options.comment;
		this.unixPermissions = options.unixPermissions;
		this.dosPermissions = options.dosPermissions;
		this._data = data;
		this._dataBinary = options.binary;
		this.options = {
			compression: options.compression,
			compressionOptions: options.compressionOptions
		};
	};
	ZipObject.prototype = {
		/**
		* Create an internal stream for the content of this object.
		* @param {String} type the type of each chunk.
		* @return StreamHelper the stream.
		*/
		internalStream: function(type) {
			var result = null, outputType = "string";
			try {
				if (!type) throw new Error("No output type specified.");
				outputType = type.toLowerCase();
				var askUnicodeString = outputType === "string" || outputType === "text";
				if (outputType === "binarystring" || outputType === "text") outputType = "string";
				result = this._decompressWorker();
				var isUnicodeString = !this._dataBinary;
				if (isUnicodeString && !askUnicodeString) result = result.pipe(new utf8.Utf8EncodeWorker());
				if (!isUnicodeString && askUnicodeString) result = result.pipe(new utf8.Utf8DecodeWorker());
			} catch (e) {
				result = new GenericWorker("error");
				result.error(e);
			}
			return new StreamHelper(result, outputType, "");
		},
		/**
		* Prepare the content in the asked type.
		* @param {String} type the type of the result.
		* @param {Function} onUpdate a function to call on each internal update.
		* @return Promise the promise of the result.
		*/
		async: function(type, onUpdate) {
			return this.internalStream(type).accumulate(onUpdate);
		},
		/**
		* Prepare the content as a nodejs stream.
		* @param {String} type the type of each chunk.
		* @param {Function} onUpdate a function to call on each internal update.
		* @return Stream the stream.
		*/
		nodeStream: function(type, onUpdate) {
			return this.internalStream(type || "nodebuffer").toNodejsStream(onUpdate);
		},
		/**
		* Return a worker for the compressed content.
		* @private
		* @param {Object} compression the compression object to use.
		* @param {Object} compressionOptions the options to use when compressing.
		* @return Worker the worker.
		*/
		_compressWorker: function(compression, compressionOptions) {
			if (this._data instanceof CompressedObject && this._data.compression.magic === compression.magic) return this._data.getCompressedWorker();
			else {
				var result = this._decompressWorker();
				if (!this._dataBinary) result = result.pipe(new utf8.Utf8EncodeWorker());
				return CompressedObject.createWorkerFrom(result, compression, compressionOptions);
			}
		},
		/**
		* Return a worker for the decompressed content.
		* @private
		* @return Worker the worker.
		*/
		_decompressWorker: function() {
			if (this._data instanceof CompressedObject) return this._data.getContentWorker();
			else if (this._data instanceof GenericWorker) return this._data;
			else return new DataWorker(this._data);
		}
	};
	var removedMethods = [
		"asText",
		"asBinary",
		"asNodeBuffer",
		"asUint8Array",
		"asArrayBuffer"
	];
	var removedFn = function() {
		throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
	};
	for (var i = 0; i < removedMethods.length; i++) ZipObject.prototype[removedMethods[i]] = removedFn;
	module.exports = ZipObject;
}));
// node_modules/pako/lib/utils/common.js
var require_common = /* @__PURE__ */ __commonJSMin(((exports) => {
	var TYPED_OK = typeof Uint8Array !== "undefined" && typeof Uint16Array !== "undefined" && typeof Int32Array !== "undefined";
	function _has(obj, key) {
		return Object.prototype.hasOwnProperty.call(obj, key);
	}
	exports.assign = function(obj) {
		var sources = Array.prototype.slice.call(arguments, 1);
		while (sources.length) {
			var source = sources.shift();
			if (!source) continue;
			if (typeof source !== "object") throw new TypeError(source + "must be non-object");
			for (var p in source) if (_has(source, p)) obj[p] = source[p];
		}
		return obj;
	};
	exports.shrinkBuf = function(buf, size) {
		if (buf.length === size) return buf;
		if (buf.subarray) return buf.subarray(0, size);
		buf.length = size;
		return buf;
	};
	var fnTyped = {
		arraySet: function(dest, src, src_offs, len, dest_offs) {
			if (src.subarray && dest.subarray) {
				dest.set(src.subarray(src_offs, src_offs + len), dest_offs);
				return;
			}
			for (var i = 0; i < len; i++) dest[dest_offs + i] = src[src_offs + i];
		},
		flattenChunks: function(chunks) {
			var i, l, len = 0, pos, chunk, result;
			for (i = 0, l = chunks.length; i < l; i++) len += chunks[i].length;
			result = new Uint8Array(len);
			pos = 0;
			for (i = 0, l = chunks.length; i < l; i++) {
				chunk = chunks[i];
				result.set(chunk, pos);
				pos += chunk.length;
			}
			return result;
		}
	};
	var fnUntyped = {
		arraySet: function(dest, src, src_offs, len, dest_offs) {
			for (var i = 0; i < len; i++) dest[dest_offs + i] = src[src_offs + i];
		},
		flattenChunks: function(chunks) {
			return [].concat.apply([], chunks);
		}
	};
	exports.setTyped = function(on) {
		if (on) {
			exports.Buf8 = Uint8Array;
			exports.Buf16 = Uint16Array;
			exports.Buf32 = Int32Array;
			exports.assign(exports, fnTyped);
		} else {
			exports.Buf8 = Array;
			exports.Buf16 = Array;
			exports.Buf32 = Array;
			exports.assign(exports, fnUntyped);
		}
	};
	exports.setTyped(TYPED_OK);
}));
// node_modules/pako/lib/zlib/trees.js
var require_trees = /* @__PURE__ */ __commonJSMin(((exports) => {
	var utils = require_common();
	var Z_FIXED = 4;
	var Z_BINARY = 0;
	var Z_TEXT = 1;
	var Z_UNKNOWN = 2;
	function zero(buf) {
		var len = buf.length;
		while (--len >= 0) buf[len] = 0;
	}
	var STORED_BLOCK = 0;
	var STATIC_TREES = 1;
	var DYN_TREES = 2;
	var MIN_MATCH = 3;
	var MAX_MATCH = 258;
	var LENGTH_CODES = 29;
	var LITERALS = 256;
	var L_CODES = LITERALS + 1 + LENGTH_CODES;
	var D_CODES = 30;
	var BL_CODES = 19;
	var HEAP_SIZE = 2 * L_CODES + 1;
	var MAX_BITS = 15;
	var Buf_size = 16;
	var MAX_BL_BITS = 7;
	var END_BLOCK = 256;
	var REP_3_6 = 16;
	var REPZ_3_10 = 17;
	var REPZ_11_138 = 18;
	var extra_lbits = [
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		1,
		1,
		1,
		1,
		2,
		2,
		2,
		2,
		3,
		3,
		3,
		3,
		4,
		4,
		4,
		4,
		5,
		5,
		5,
		5,
		0
	];
	var extra_dbits = [
		0,
		0,
		0,
		0,
		1,
		1,
		2,
		2,
		3,
		3,
		4,
		4,
		5,
		5,
		6,
		6,
		7,
		7,
		8,
		8,
		9,
		9,
		10,
		10,
		11,
		11,
		12,
		12,
		13,
		13
	];
	var extra_blbits = [
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		2,
		3,
		7
	];
	var bl_order = [
		16,
		17,
		18,
		0,
		8,
		7,
		9,
		6,
		10,
		5,
		11,
		4,
		12,
		3,
		13,
		2,
		14,
		1,
		15
	];
	var DIST_CODE_LEN = 512;
	var static_ltree = new Array((L_CODES + 2) * 2);
	zero(static_ltree);
	var static_dtree = new Array(D_CODES * 2);
	zero(static_dtree);
	var _dist_code = new Array(DIST_CODE_LEN);
	zero(_dist_code);
	var _length_code = new Array(MAX_MATCH - MIN_MATCH + 1);
	zero(_length_code);
	var base_length = new Array(LENGTH_CODES);
	zero(base_length);
	var base_dist = new Array(D_CODES);
	zero(base_dist);
	function StaticTreeDesc(static_tree, extra_bits, extra_base, elems, max_length) {
		this.static_tree = static_tree;
		this.extra_bits = extra_bits;
		this.extra_base = extra_base;
		this.elems = elems;
		this.max_length = max_length;
		this.has_stree = static_tree && static_tree.length;
	}
	var static_l_desc;
	var static_d_desc;
	var static_bl_desc;
	function TreeDesc(dyn_tree, stat_desc) {
		this.dyn_tree = dyn_tree;
		this.max_code = 0;
		this.stat_desc = stat_desc;
	}
	function d_code(dist) {
		return dist < 256 ? _dist_code[dist] : _dist_code[256 + (dist >>> 7)];
	}
	function put_short(s, w) {
		s.pending_buf[s.pending++] = w & 255;
		s.pending_buf[s.pending++] = w >>> 8 & 255;
	}
	function send_bits(s, value, length) {
		if (s.bi_valid > Buf_size - length) {
			s.bi_buf |= value << s.bi_valid & 65535;
			put_short(s, s.bi_buf);
			s.bi_buf = value >> Buf_size - s.bi_valid;
			s.bi_valid += length - Buf_size;
		} else {
			s.bi_buf |= value << s.bi_valid & 65535;
			s.bi_valid += length;
		}
	}
	function send_code(s, c, tree) {
		send_bits(s, tree[c * 2], tree[c * 2 + 1]);
	}
	function bi_reverse(code, len) {
		var res = 0;
		do {
			res |= code & 1;
			code >>>= 1;
			res <<= 1;
		} while (--len > 0);
		return res >>> 1;
	}
	function bi_flush(s) {
		if (s.bi_valid === 16) {
			put_short(s, s.bi_buf);
			s.bi_buf = 0;
			s.bi_valid = 0;
		} else if (s.bi_valid >= 8) {
			s.pending_buf[s.pending++] = s.bi_buf & 255;
			s.bi_buf >>= 8;
			s.bi_valid -= 8;
		}
	}
	function gen_bitlen(s, desc) {
		var tree = desc.dyn_tree;
		var max_code = desc.max_code;
		var stree = desc.stat_desc.static_tree;
		var has_stree = desc.stat_desc.has_stree;
		var extra = desc.stat_desc.extra_bits;
		var base = desc.stat_desc.extra_base;
		var max_length = desc.stat_desc.max_length;
		var h;
		var n, m;
		var bits;
		var xbits;
		var f;
		var overflow = 0;
		for (bits = 0; bits <= MAX_BITS; bits++) s.bl_count[bits] = 0;
		tree[s.heap[s.heap_max] * 2 + 1] = 0;
		for (h = s.heap_max + 1; h < HEAP_SIZE; h++) {
			n = s.heap[h];
			bits = tree[tree[n * 2 + 1] * 2 + 1] + 1;
			if (bits > max_length) {
				bits = max_length;
				overflow++;
			}
			tree[n * 2 + 1] = bits;
			if (n > max_code) continue;
			s.bl_count[bits]++;
			xbits = 0;
			if (n >= base) xbits = extra[n - base];
			f = tree[n * 2];
			s.opt_len += f * (bits + xbits);
			if (has_stree) s.static_len += f * (stree[n * 2 + 1] + xbits);
		}
		if (overflow === 0) return;
		do {
			bits = max_length - 1;
			while (s.bl_count[bits] === 0) bits--;
			s.bl_count[bits]--;
			s.bl_count[bits + 1] += 2;
			s.bl_count[max_length]--;
			overflow -= 2;
		} while (overflow > 0);
		for (bits = max_length; bits !== 0; bits--) {
			n = s.bl_count[bits];
			while (n !== 0) {
				m = s.heap[--h];
				if (m > max_code) continue;
				if (tree[m * 2 + 1] !== bits) {
					s.opt_len += (bits - tree[m * 2 + 1]) * tree[m * 2];
					tree[m * 2 + 1] = bits;
				}
				n--;
			}
		}
	}
	function gen_codes(tree, max_code, bl_count) {
		var next_code = new Array(MAX_BITS + 1);
		var code = 0;
		var bits;
		var n;
		for (bits = 1; bits <= MAX_BITS; bits++) next_code[bits] = code = code + bl_count[bits - 1] << 1;
		for (n = 0; n <= max_code; n++) {
			var len = tree[n * 2 + 1];
			if (len === 0) continue;
			tree[n * 2] = bi_reverse(next_code[len]++, len);
		}
	}
	function tr_static_init() {
		var n;
		var bits;
		var length;
		var code;
		var dist;
		var bl_count = new Array(MAX_BITS + 1);
		length = 0;
		for (code = 0; code < LENGTH_CODES - 1; code++) {
			base_length[code] = length;
			for (n = 0; n < 1 << extra_lbits[code]; n++) _length_code[length++] = code;
		}
		_length_code[length - 1] = code;
		dist = 0;
		for (code = 0; code < 16; code++) {
			base_dist[code] = dist;
			for (n = 0; n < 1 << extra_dbits[code]; n++) _dist_code[dist++] = code;
		}
		dist >>= 7;
		for (; code < D_CODES; code++) {
			base_dist[code] = dist << 7;
			for (n = 0; n < 1 << extra_dbits[code] - 7; n++) _dist_code[256 + dist++] = code;
		}
		for (bits = 0; bits <= MAX_BITS; bits++) bl_count[bits] = 0;
		n = 0;
		while (n <= 143) {
			static_ltree[n * 2 + 1] = 8;
			n++;
			bl_count[8]++;
		}
		while (n <= 255) {
			static_ltree[n * 2 + 1] = 9;
			n++;
			bl_count[9]++;
		}
		while (n <= 279) {
			static_ltree[n * 2 + 1] = 7;
			n++;
			bl_count[7]++;
		}
		while (n <= 287) {
			static_ltree[n * 2 + 1] = 8;
			n++;
			bl_count[8]++;
		}
		gen_codes(static_ltree, L_CODES + 1, bl_count);
		for (n = 0; n < D_CODES; n++) {
			static_dtree[n * 2 + 1] = 5;
			static_dtree[n * 2] = bi_reverse(n, 5);
		}
		static_l_desc = new StaticTreeDesc(static_ltree, extra_lbits, LITERALS + 1, L_CODES, MAX_BITS);
		static_d_desc = new StaticTreeDesc(static_dtree, extra_dbits, 0, D_CODES, MAX_BITS);
		static_bl_desc = new StaticTreeDesc(new Array(0), extra_blbits, 0, BL_CODES, MAX_BL_BITS);
	}
	function init_block(s) {
		var n = 0;
		for (; n < L_CODES; n++) s.dyn_ltree[n * 2] = 0;
		for (n = 0; n < D_CODES; n++) s.dyn_dtree[n * 2] = 0;
		for (n = 0; n < BL_CODES; n++) s.bl_tree[n * 2] = 0;
		s.dyn_ltree[END_BLOCK * 2] = 1;
		s.opt_len = s.static_len = 0;
		s.last_lit = s.matches = 0;
	}
	function bi_windup(s) {
		if (s.bi_valid > 8) put_short(s, s.bi_buf);
		else if (s.bi_valid > 0) s.pending_buf[s.pending++] = s.bi_buf;
		s.bi_buf = 0;
		s.bi_valid = 0;
	}
	function copy_block(s, buf, len, header) {
		bi_windup(s);
		if (header) {
			put_short(s, len);
			put_short(s, ~len);
		}
		utils.arraySet(s.pending_buf, s.window, buf, len, s.pending);
		s.pending += len;
	}
	function smaller(tree, n, m, depth) {
		var _n2 = n * 2;
		var _m2 = m * 2;
		return tree[_n2] < tree[_m2] || tree[_n2] === tree[_m2] && depth[n] <= depth[m];
	}
	function pqdownheap(s, tree, k) {
		var v = s.heap[k];
		var j = k << 1;
		while (j <= s.heap_len) {
			if (j < s.heap_len && smaller(tree, s.heap[j + 1], s.heap[j], s.depth)) j++;
			if (smaller(tree, v, s.heap[j], s.depth)) break;
			s.heap[k] = s.heap[j];
			k = j;
			j <<= 1;
		}
		s.heap[k] = v;
	}
	function compress_block(s, ltree, dtree) {
		var dist;
		var lc;
		var lx = 0;
		var code;
		var extra;
		if (s.last_lit !== 0) do {
			dist = s.pending_buf[s.d_buf + lx * 2] << 8 | s.pending_buf[s.d_buf + lx * 2 + 1];
			lc = s.pending_buf[s.l_buf + lx];
			lx++;
			if (dist === 0) send_code(s, lc, ltree);
			else {
				code = _length_code[lc];
				send_code(s, code + LITERALS + 1, ltree);
				extra = extra_lbits[code];
				if (extra !== 0) {
					lc -= base_length[code];
					send_bits(s, lc, extra);
				}
				dist--;
				code = d_code(dist);
				send_code(s, code, dtree);
				extra = extra_dbits[code];
				if (extra !== 0) {
					dist -= base_dist[code];
					send_bits(s, dist, extra);
				}
			}
		} while (lx < s.last_lit);
		send_code(s, END_BLOCK, ltree);
	}
	function build_tree(s, desc) {
		var tree = desc.dyn_tree;
		var stree = desc.stat_desc.static_tree;
		var has_stree = desc.stat_desc.has_stree;
		var elems = desc.stat_desc.elems;
		var n, m;
		var max_code = -1;
		var node;
		s.heap_len = 0;
		s.heap_max = HEAP_SIZE;
		for (n = 0; n < elems; n++) if (tree[n * 2] !== 0) {
			s.heap[++s.heap_len] = max_code = n;
			s.depth[n] = 0;
		} else tree[n * 2 + 1] = 0;
		while (s.heap_len < 2) {
			node = s.heap[++s.heap_len] = max_code < 2 ? ++max_code : 0;
			tree[node * 2] = 1;
			s.depth[node] = 0;
			s.opt_len--;
			if (has_stree) s.static_len -= stree[node * 2 + 1];
		}
		desc.max_code = max_code;
		for (n = s.heap_len >> 1; n >= 1; n--) pqdownheap(s, tree, n);
		node = elems;
		do {
			/*** pqremove ***/
			n = s.heap[1];
			s.heap[1] = s.heap[s.heap_len--];
			pqdownheap(s, tree, 1);
			m = s.heap[1];
			s.heap[--s.heap_max] = n;
			s.heap[--s.heap_max] = m;
			tree[node * 2] = tree[n * 2] + tree[m * 2];
			s.depth[node] = (s.depth[n] >= s.depth[m] ? s.depth[n] : s.depth[m]) + 1;
			tree[n * 2 + 1] = tree[m * 2 + 1] = node;
			s.heap[1] = node++;
			pqdownheap(s, tree, 1);
		} while (s.heap_len >= 2);
		s.heap[--s.heap_max] = s.heap[1];
		gen_bitlen(s, desc);
		gen_codes(tree, max_code, s.bl_count);
	}
	function scan_tree(s, tree, max_code) {
		var n;
		var prevlen = -1;
		var curlen;
		var nextlen = tree[1];
		var count = 0;
		var max_count = 7;
		var min_count = 4;
		if (nextlen === 0) {
			max_count = 138;
			min_count = 3;
		}
		tree[(max_code + 1) * 2 + 1] = 65535;
		for (n = 0; n <= max_code; n++) {
			curlen = nextlen;
			nextlen = tree[(n + 1) * 2 + 1];
			if (++count < max_count && curlen === nextlen) continue;
			else if (count < min_count) s.bl_tree[curlen * 2] += count;
			else if (curlen !== 0) {
				if (curlen !== prevlen) s.bl_tree[curlen * 2]++;
				s.bl_tree[REP_3_6 * 2]++;
			} else if (count <= 10) s.bl_tree[REPZ_3_10 * 2]++;
			else s.bl_tree[REPZ_11_138 * 2]++;
			count = 0;
			prevlen = curlen;
			if (nextlen === 0) {
				max_count = 138;
				min_count = 3;
			} else if (curlen === nextlen) {
				max_count = 6;
				min_count = 3;
			} else {
				max_count = 7;
				min_count = 4;
			}
		}
	}
	function send_tree(s, tree, max_code) {
		var n;
		var prevlen = -1;
		var curlen;
		var nextlen = tree[1];
		var count = 0;
		var max_count = 7;
		var min_count = 4;
		if (nextlen === 0) {
			max_count = 138;
			min_count = 3;
		}
		for (n = 0; n <= max_code; n++) {
			curlen = nextlen;
			nextlen = tree[(n + 1) * 2 + 1];
			if (++count < max_count && curlen === nextlen) continue;
			else if (count < min_count) do
				send_code(s, curlen, s.bl_tree);
			while (--count !== 0);
			else if (curlen !== 0) {
				if (curlen !== prevlen) {
					send_code(s, curlen, s.bl_tree);
					count--;
				}
				send_code(s, REP_3_6, s.bl_tree);
				send_bits(s, count - 3, 2);
			} else if (count <= 10) {
				send_code(s, REPZ_3_10, s.bl_tree);
				send_bits(s, count - 3, 3);
			} else {
				send_code(s, REPZ_11_138, s.bl_tree);
				send_bits(s, count - 11, 7);
			}
			count = 0;
			prevlen = curlen;
			if (nextlen === 0) {
				max_count = 138;
				min_count = 3;
			} else if (curlen === nextlen) {
				max_count = 6;
				min_count = 3;
			} else {
				max_count = 7;
				min_count = 4;
			}
		}
	}
	function build_bl_tree(s) {
		var max_blindex;
		scan_tree(s, s.dyn_ltree, s.l_desc.max_code);
		scan_tree(s, s.dyn_dtree, s.d_desc.max_code);
		build_tree(s, s.bl_desc);
		for (max_blindex = BL_CODES - 1; max_blindex >= 3; max_blindex--) if (s.bl_tree[bl_order[max_blindex] * 2 + 1] !== 0) break;
		s.opt_len += 3 * (max_blindex + 1) + 5 + 5 + 4;
		return max_blindex;
	}
	function send_all_trees(s, lcodes, dcodes, blcodes) {
		var rank;
		send_bits(s, lcodes - 257, 5);
		send_bits(s, dcodes - 1, 5);
		send_bits(s, blcodes - 4, 4);
		for (rank = 0; rank < blcodes; rank++) send_bits(s, s.bl_tree[bl_order[rank] * 2 + 1], 3);
		send_tree(s, s.dyn_ltree, lcodes - 1);
		send_tree(s, s.dyn_dtree, dcodes - 1);
	}
	function detect_data_type(s) {
		var black_mask = 4093624447;
		var n = 0;
		for (; n <= 31; n++, black_mask >>>= 1) if (black_mask & 1 && s.dyn_ltree[n * 2] !== 0) return Z_BINARY;
		if (s.dyn_ltree[18] !== 0 || s.dyn_ltree[20] !== 0 || s.dyn_ltree[26] !== 0) return Z_TEXT;
		for (n = 32; n < LITERALS; n++) if (s.dyn_ltree[n * 2] !== 0) return Z_TEXT;
		return Z_BINARY;
	}
	var static_init_done = false;
	function _tr_init(s) {
		if (!static_init_done) {
			tr_static_init();
			static_init_done = true;
		}
		s.l_desc = new TreeDesc(s.dyn_ltree, static_l_desc);
		s.d_desc = new TreeDesc(s.dyn_dtree, static_d_desc);
		s.bl_desc = new TreeDesc(s.bl_tree, static_bl_desc);
		s.bi_buf = 0;
		s.bi_valid = 0;
		init_block(s);
	}
	function _tr_stored_block(s, buf, stored_len, last) {
		send_bits(s, (STORED_BLOCK << 1) + (last ? 1 : 0), 3);
		copy_block(s, buf, stored_len, true);
	}
	function _tr_align(s) {
		send_bits(s, STATIC_TREES << 1, 3);
		send_code(s, END_BLOCK, static_ltree);
		bi_flush(s);
	}
	function _tr_flush_block(s, buf, stored_len, last) {
		var opt_lenb, static_lenb;
		var max_blindex = 0;
		if (s.level > 0) {
			if (s.strm.data_type === Z_UNKNOWN) s.strm.data_type = detect_data_type(s);
			build_tree(s, s.l_desc);
			build_tree(s, s.d_desc);
			max_blindex = build_bl_tree(s);
			opt_lenb = s.opt_len + 3 + 7 >>> 3;
			static_lenb = s.static_len + 3 + 7 >>> 3;
			if (static_lenb <= opt_lenb) opt_lenb = static_lenb;
		} else opt_lenb = static_lenb = stored_len + 5;
		if (stored_len + 4 <= opt_lenb && buf !== -1) _tr_stored_block(s, buf, stored_len, last);
		else if (s.strategy === Z_FIXED || static_lenb === opt_lenb) {
			send_bits(s, (STATIC_TREES << 1) + (last ? 1 : 0), 3);
			compress_block(s, static_ltree, static_dtree);
		} else {
			send_bits(s, (DYN_TREES << 1) + (last ? 1 : 0), 3);
			send_all_trees(s, s.l_desc.max_code + 1, s.d_desc.max_code + 1, max_blindex + 1);
			compress_block(s, s.dyn_ltree, s.dyn_dtree);
		}
		init_block(s);
		if (last) bi_windup(s);
	}
	function _tr_tally(s, dist, lc) {
		s.pending_buf[s.d_buf + s.last_lit * 2] = dist >>> 8 & 255;
		s.pending_buf[s.d_buf + s.last_lit * 2 + 1] = dist & 255;
		s.pending_buf[s.l_buf + s.last_lit] = lc & 255;
		s.last_lit++;
		if (dist === 0) s.dyn_ltree[lc * 2]++;
		else {
			s.matches++;
			dist--;
			s.dyn_ltree[(_length_code[lc] + LITERALS + 1) * 2]++;
			s.dyn_dtree[d_code(dist) * 2]++;
		}
		return s.last_lit === s.lit_bufsize - 1;
	}
	exports._tr_init = _tr_init;
	exports._tr_stored_block = _tr_stored_block;
	exports._tr_flush_block = _tr_flush_block;
	exports._tr_tally = _tr_tally;
	exports._tr_align = _tr_align;
}));
// node_modules/pako/lib/zlib/adler32.js
var require_adler32 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	function adler32(adler, buf, len, pos) {
		var s1 = adler & 65535 | 0, s2 = adler >>> 16 & 65535 | 0, n = 0;
		while (len !== 0) {
			n = len > 2e3 ? 2e3 : len;
			len -= n;
			do {
				s1 = s1 + buf[pos++] | 0;
				s2 = s2 + s1 | 0;
			} while (--n);
			s1 %= 65521;
			s2 %= 65521;
		}
		return s1 | s2 << 16 | 0;
	}
	module.exports = adler32;
}));
// node_modules/pako/lib/zlib/crc32.js
var require_crc32 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	function makeTable() {
		var c, table = [];
		for (var n = 0; n < 256; n++) {
			c = n;
			for (var k = 0; k < 8; k++) c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
			table[n] = c;
		}
		return table;
	}
	var crcTable = makeTable();
	function crc32(crc, buf, len, pos) {
		var t = crcTable, end = pos + len;
		crc ^= -1;
		for (var i = pos; i < end; i++) crc = crc >>> 8 ^ t[(crc ^ buf[i]) & 255];
		return crc ^ -1;
	}
	module.exports = crc32;
}));
// node_modules/pako/lib/zlib/messages.js
var require_messages = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = {
		2: "need dictionary",
		1: "stream end",
		0: "",
		"-1": "file error",
		"-2": "stream error",
		"-3": "data error",
		"-4": "insufficient memory",
		"-5": "buffer error",
		"-6": "incompatible version"
	};
}));
// node_modules/pako/lib/zlib/deflate.js
var require_deflate$1 = /* @__PURE__ */ __commonJSMin(((exports) => {
	var utils = require_common();
	var trees = require_trees();
	var adler32 = require_adler32();
	var crc32 = require_crc32();
	var msg = require_messages();
	var Z_NO_FLUSH = 0;
	var Z_PARTIAL_FLUSH = 1;
	var Z_FULL_FLUSH = 3;
	var Z_FINISH = 4;
	var Z_BLOCK = 5;
	var Z_OK = 0;
	var Z_STREAM_END = 1;
	var Z_STREAM_ERROR = -2;
	var Z_DATA_ERROR = -3;
	var Z_BUF_ERROR = -5;
	var Z_DEFAULT_COMPRESSION = -1;
	var Z_FILTERED = 1;
	var Z_HUFFMAN_ONLY = 2;
	var Z_RLE = 3;
	var Z_FIXED = 4;
	var Z_DEFAULT_STRATEGY = 0;
	var Z_UNKNOWN = 2;
	var Z_DEFLATED = 8;
	var MAX_MEM_LEVEL = 9;
	var MAX_WBITS = 15;
	var DEF_MEM_LEVEL = 8;
	var L_CODES = 286;
	var D_CODES = 30;
	var BL_CODES = 19;
	var HEAP_SIZE = 2 * L_CODES + 1;
	var MAX_BITS = 15;
	var MIN_MATCH = 3;
	var MAX_MATCH = 258;
	var MIN_LOOKAHEAD = MAX_MATCH + MIN_MATCH + 1;
	var PRESET_DICT = 32;
	var INIT_STATE = 42;
	var EXTRA_STATE = 69;
	var NAME_STATE = 73;
	var COMMENT_STATE = 91;
	var HCRC_STATE = 103;
	var BUSY_STATE = 113;
	var FINISH_STATE = 666;
	var BS_NEED_MORE = 1;
	var BS_BLOCK_DONE = 2;
	var BS_FINISH_STARTED = 3;
	var BS_FINISH_DONE = 4;
	var OS_CODE = 3;
	function err(strm, errorCode) {
		strm.msg = msg[errorCode];
		return errorCode;
	}
	function rank(f) {
		return (f << 1) - (f > 4 ? 9 : 0);
	}
	function zero(buf) {
		var len = buf.length;
		while (--len >= 0) buf[len] = 0;
	}
	function flush_pending(strm) {
		var s = strm.state;
		var len = s.pending;
		if (len > strm.avail_out) len = strm.avail_out;
		if (len === 0) return;
		utils.arraySet(strm.output, s.pending_buf, s.pending_out, len, strm.next_out);
		strm.next_out += len;
		s.pending_out += len;
		strm.total_out += len;
		strm.avail_out -= len;
		s.pending -= len;
		if (s.pending === 0) s.pending_out = 0;
	}
	function flush_block_only(s, last) {
		trees._tr_flush_block(s, s.block_start >= 0 ? s.block_start : -1, s.strstart - s.block_start, last);
		s.block_start = s.strstart;
		flush_pending(s.strm);
	}
	function put_byte(s, b) {
		s.pending_buf[s.pending++] = b;
	}
	function putShortMSB(s, b) {
		s.pending_buf[s.pending++] = b >>> 8 & 255;
		s.pending_buf[s.pending++] = b & 255;
	}
	function read_buf(strm, buf, start, size) {
		var len = strm.avail_in;
		if (len > size) len = size;
		if (len === 0) return 0;
		strm.avail_in -= len;
		utils.arraySet(buf, strm.input, strm.next_in, len, start);
		if (strm.state.wrap === 1) strm.adler = adler32(strm.adler, buf, len, start);
		else if (strm.state.wrap === 2) strm.adler = crc32(strm.adler, buf, len, start);
		strm.next_in += len;
		strm.total_in += len;
		return len;
	}
	function longest_match(s, cur_match) {
		var chain_length = s.max_chain_length;
		var scan = s.strstart;
		var match;
		var len;
		var best_len = s.prev_length;
		var nice_match = s.nice_match;
		var limit = s.strstart > s.w_size - MIN_LOOKAHEAD ? s.strstart - (s.w_size - MIN_LOOKAHEAD) : 0;
		var _win = s.window;
		var wmask = s.w_mask;
		var prev = s.prev;
		var strend = s.strstart + MAX_MATCH;
		var scan_end1 = _win[scan + best_len - 1];
		var scan_end = _win[scan + best_len];
		if (s.prev_length >= s.good_match) chain_length >>= 2;
		if (nice_match > s.lookahead) nice_match = s.lookahead;
		do {
			match = cur_match;
			if (_win[match + best_len] !== scan_end || _win[match + best_len - 1] !== scan_end1 || _win[match] !== _win[scan] || _win[++match] !== _win[scan + 1]) continue;
			scan += 2;
			match++;
			do;
			while (_win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && scan < strend);
			len = MAX_MATCH - (strend - scan);
			scan = strend - MAX_MATCH;
			if (len > best_len) {
				s.match_start = cur_match;
				best_len = len;
				if (len >= nice_match) break;
				scan_end1 = _win[scan + best_len - 1];
				scan_end = _win[scan + best_len];
			}
		} while ((cur_match = prev[cur_match & wmask]) > limit && --chain_length !== 0);
		if (best_len <= s.lookahead) return best_len;
		return s.lookahead;
	}
	function fill_window(s) {
		var _w_size = s.w_size;
		var p, n, m, more, str;
		do {
			more = s.window_size - s.lookahead - s.strstart;
			if (s.strstart >= _w_size + (_w_size - MIN_LOOKAHEAD)) {
				utils.arraySet(s.window, s.window, _w_size, _w_size, 0);
				s.match_start -= _w_size;
				s.strstart -= _w_size;
				s.block_start -= _w_size;
				n = s.hash_size;
				p = n;
				do {
					m = s.head[--p];
					s.head[p] = m >= _w_size ? m - _w_size : 0;
				} while (--n);
				n = _w_size;
				p = n;
				do {
					m = s.prev[--p];
					s.prev[p] = m >= _w_size ? m - _w_size : 0;
				} while (--n);
				more += _w_size;
			}
			if (s.strm.avail_in === 0) break;
			n = read_buf(s.strm, s.window, s.strstart + s.lookahead, more);
			s.lookahead += n;
			if (s.lookahead + s.insert >= MIN_MATCH) {
				str = s.strstart - s.insert;
				s.ins_h = s.window[str];
				s.ins_h = (s.ins_h << s.hash_shift ^ s.window[str + 1]) & s.hash_mask;
				while (s.insert) {
					s.ins_h = (s.ins_h << s.hash_shift ^ s.window[str + MIN_MATCH - 1]) & s.hash_mask;
					s.prev[str & s.w_mask] = s.head[s.ins_h];
					s.head[s.ins_h] = str;
					str++;
					s.insert--;
					if (s.lookahead + s.insert < MIN_MATCH) break;
				}
			}
		} while (s.lookahead < MIN_LOOKAHEAD && s.strm.avail_in !== 0);
	}
	function deflate_stored(s, flush) {
		var max_block_size = 65535;
		if (max_block_size > s.pending_buf_size - 5) max_block_size = s.pending_buf_size - 5;
		for (;;) {
			if (s.lookahead <= 1) {
				fill_window(s);
				if (s.lookahead === 0 && flush === Z_NO_FLUSH) return BS_NEED_MORE;
				if (s.lookahead === 0) break;
			}
			s.strstart += s.lookahead;
			s.lookahead = 0;
			var max_start = s.block_start + max_block_size;
			if (s.strstart === 0 || s.strstart >= max_start) {
				s.lookahead = s.strstart - max_start;
				s.strstart = max_start;
				/*** FLUSH_BLOCK(s, 0); ***/
				flush_block_only(s, false);
				if (s.strm.avail_out === 0) return BS_NEED_MORE;
			}
			if (s.strstart - s.block_start >= s.w_size - MIN_LOOKAHEAD) {
				/*** FLUSH_BLOCK(s, 0); ***/
				flush_block_only(s, false);
				if (s.strm.avail_out === 0) return BS_NEED_MORE;
			}
		}
		s.insert = 0;
		if (flush === Z_FINISH) {
			/*** FLUSH_BLOCK(s, 1); ***/
			flush_block_only(s, true);
			if (s.strm.avail_out === 0) return BS_FINISH_STARTED;
			return BS_FINISH_DONE;
		}
		if (s.strstart > s.block_start) {
			/*** FLUSH_BLOCK(s, 0); ***/
			flush_block_only(s, false);
			if (s.strm.avail_out === 0) return BS_NEED_MORE;
		}
		return BS_NEED_MORE;
	}
	function deflate_fast(s, flush) {
		var hash_head;
		var bflush;
		for (;;) {
			if (s.lookahead < MIN_LOOKAHEAD) {
				fill_window(s);
				if (s.lookahead < MIN_LOOKAHEAD && flush === Z_NO_FLUSH) return BS_NEED_MORE;
				if (s.lookahead === 0) break;
			}
			hash_head = 0;
			if (s.lookahead >= MIN_MATCH) {
				/*** INSERT_STRING(s, s.strstart, hash_head); ***/
				s.ins_h = (s.ins_h << s.hash_shift ^ s.window[s.strstart + MIN_MATCH - 1]) & s.hash_mask;
				hash_head = s.prev[s.strstart & s.w_mask] = s.head[s.ins_h];
				s.head[s.ins_h] = s.strstart;
			}
			if (hash_head !== 0 && s.strstart - hash_head <= s.w_size - MIN_LOOKAHEAD) s.match_length = longest_match(s, hash_head);
			if (s.match_length >= MIN_MATCH) {
				/*** _tr_tally_dist(s, s.strstart - s.match_start,
				s.match_length - MIN_MATCH, bflush); ***/
				bflush = trees._tr_tally(s, s.strstart - s.match_start, s.match_length - MIN_MATCH);
				s.lookahead -= s.match_length;
				if (s.match_length <= s.max_lazy_match && s.lookahead >= MIN_MATCH) {
					s.match_length--;
					do {
						s.strstart++;
						/*** INSERT_STRING(s, s.strstart, hash_head); ***/
						s.ins_h = (s.ins_h << s.hash_shift ^ s.window[s.strstart + MIN_MATCH - 1]) & s.hash_mask;
						hash_head = s.prev[s.strstart & s.w_mask] = s.head[s.ins_h];
						s.head[s.ins_h] = s.strstart;
					} while (--s.match_length !== 0);
					s.strstart++;
				} else {
					s.strstart += s.match_length;
					s.match_length = 0;
					s.ins_h = s.window[s.strstart];
					s.ins_h = (s.ins_h << s.hash_shift ^ s.window[s.strstart + 1]) & s.hash_mask;
				}
			} else {
				/*** _tr_tally_lit(s, s.window[s.strstart], bflush); ***/
				bflush = trees._tr_tally(s, 0, s.window[s.strstart]);
				s.lookahead--;
				s.strstart++;
			}
			if (bflush) {
				/*** FLUSH_BLOCK(s, 0); ***/
				flush_block_only(s, false);
				if (s.strm.avail_out === 0) return BS_NEED_MORE;
			}
		}
		s.insert = s.strstart < MIN_MATCH - 1 ? s.strstart : MIN_MATCH - 1;
		if (flush === Z_FINISH) {
			/*** FLUSH_BLOCK(s, 1); ***/
			flush_block_only(s, true);
			if (s.strm.avail_out === 0) return BS_FINISH_STARTED;
			return BS_FINISH_DONE;
		}
		if (s.last_lit) {
			/*** FLUSH_BLOCK(s, 0); ***/
			flush_block_only(s, false);
			if (s.strm.avail_out === 0) return BS_NEED_MORE;
		}
		return BS_BLOCK_DONE;
	}
	function deflate_slow(s, flush) {
		var hash_head;
		var bflush;
		var max_insert;
		for (;;) {
			if (s.lookahead < MIN_LOOKAHEAD) {
				fill_window(s);
				if (s.lookahead < MIN_LOOKAHEAD && flush === Z_NO_FLUSH) return BS_NEED_MORE;
				if (s.lookahead === 0) break;
			}
			hash_head = 0;
			if (s.lookahead >= MIN_MATCH) {
				/*** INSERT_STRING(s, s.strstart, hash_head); ***/
				s.ins_h = (s.ins_h << s.hash_shift ^ s.window[s.strstart + MIN_MATCH - 1]) & s.hash_mask;
				hash_head = s.prev[s.strstart & s.w_mask] = s.head[s.ins_h];
				s.head[s.ins_h] = s.strstart;
			}
			s.prev_length = s.match_length;
			s.prev_match = s.match_start;
			s.match_length = MIN_MATCH - 1;
			if (hash_head !== 0 && s.prev_length < s.max_lazy_match && s.strstart - hash_head <= s.w_size - MIN_LOOKAHEAD) {
				s.match_length = longest_match(s, hash_head);
				if (s.match_length <= 5 && (s.strategy === Z_FILTERED || s.match_length === MIN_MATCH && s.strstart - s.match_start > 4096)) s.match_length = MIN_MATCH - 1;
			}
			if (s.prev_length >= MIN_MATCH && s.match_length <= s.prev_length) {
				max_insert = s.strstart + s.lookahead - MIN_MATCH;
				/***_tr_tally_dist(s, s.strstart - 1 - s.prev_match,
				s.prev_length - MIN_MATCH, bflush);***/
				bflush = trees._tr_tally(s, s.strstart - 1 - s.prev_match, s.prev_length - MIN_MATCH);
				s.lookahead -= s.prev_length - 1;
				s.prev_length -= 2;
				do
					if (++s.strstart <= max_insert) {
						/*** INSERT_STRING(s, s.strstart, hash_head); ***/
						s.ins_h = (s.ins_h << s.hash_shift ^ s.window[s.strstart + MIN_MATCH - 1]) & s.hash_mask;
						hash_head = s.prev[s.strstart & s.w_mask] = s.head[s.ins_h];
						s.head[s.ins_h] = s.strstart;
					}
				while (--s.prev_length !== 0);
				s.match_available = 0;
				s.match_length = MIN_MATCH - 1;
				s.strstart++;
				if (bflush) {
					/*** FLUSH_BLOCK(s, 0); ***/
					flush_block_only(s, false);
					if (s.strm.avail_out === 0) return BS_NEED_MORE;
				}
			} else if (s.match_available) {
				/*** _tr_tally_lit(s, s.window[s.strstart-1], bflush); ***/
				bflush = trees._tr_tally(s, 0, s.window[s.strstart - 1]);
				if (bflush)
 /*** FLUSH_BLOCK_ONLY(s, 0) ***/
				flush_block_only(s, false);
				s.strstart++;
				s.lookahead--;
				if (s.strm.avail_out === 0) return BS_NEED_MORE;
			} else {
				s.match_available = 1;
				s.strstart++;
				s.lookahead--;
			}
		}
		if (s.match_available) {
			/*** _tr_tally_lit(s, s.window[s.strstart-1], bflush); ***/
			bflush = trees._tr_tally(s, 0, s.window[s.strstart - 1]);
			s.match_available = 0;
		}
		s.insert = s.strstart < MIN_MATCH - 1 ? s.strstart : MIN_MATCH - 1;
		if (flush === Z_FINISH) {
			/*** FLUSH_BLOCK(s, 1); ***/
			flush_block_only(s, true);
			if (s.strm.avail_out === 0) return BS_FINISH_STARTED;
			return BS_FINISH_DONE;
		}
		if (s.last_lit) {
			/*** FLUSH_BLOCK(s, 0); ***/
			flush_block_only(s, false);
			if (s.strm.avail_out === 0) return BS_NEED_MORE;
		}
		return BS_BLOCK_DONE;
	}
	function deflate_rle(s, flush) {
		var bflush;
		var prev;
		var scan, strend;
		var _win = s.window;
		for (;;) {
			if (s.lookahead <= MAX_MATCH) {
				fill_window(s);
				if (s.lookahead <= MAX_MATCH && flush === Z_NO_FLUSH) return BS_NEED_MORE;
				if (s.lookahead === 0) break;
			}
			s.match_length = 0;
			if (s.lookahead >= MIN_MATCH && s.strstart > 0) {
				scan = s.strstart - 1;
				prev = _win[scan];
				if (prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan]) {
					strend = s.strstart + MAX_MATCH;
					do;
					while (prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && scan < strend);
					s.match_length = MAX_MATCH - (strend - scan);
					if (s.match_length > s.lookahead) s.match_length = s.lookahead;
				}
			}
			if (s.match_length >= MIN_MATCH) {
				/*** _tr_tally_dist(s, 1, s.match_length - MIN_MATCH, bflush); ***/
				bflush = trees._tr_tally(s, 1, s.match_length - MIN_MATCH);
				s.lookahead -= s.match_length;
				s.strstart += s.match_length;
				s.match_length = 0;
			} else {
				/*** _tr_tally_lit(s, s.window[s.strstart], bflush); ***/
				bflush = trees._tr_tally(s, 0, s.window[s.strstart]);
				s.lookahead--;
				s.strstart++;
			}
			if (bflush) {
				/*** FLUSH_BLOCK(s, 0); ***/
				flush_block_only(s, false);
				if (s.strm.avail_out === 0) return BS_NEED_MORE;
			}
		}
		s.insert = 0;
		if (flush === Z_FINISH) {
			/*** FLUSH_BLOCK(s, 1); ***/
			flush_block_only(s, true);
			if (s.strm.avail_out === 0) return BS_FINISH_STARTED;
			return BS_FINISH_DONE;
		}
		if (s.last_lit) {
			/*** FLUSH_BLOCK(s, 0); ***/
			flush_block_only(s, false);
			if (s.strm.avail_out === 0) return BS_NEED_MORE;
		}
		return BS_BLOCK_DONE;
	}
	function deflate_huff(s, flush) {
		var bflush;
		for (;;) {
			if (s.lookahead === 0) {
				fill_window(s);
				if (s.lookahead === 0) {
					if (flush === Z_NO_FLUSH) return BS_NEED_MORE;
					break;
				}
			}
			s.match_length = 0;
			/*** _tr_tally_lit(s, s.window[s.strstart], bflush); ***/
			bflush = trees._tr_tally(s, 0, s.window[s.strstart]);
			s.lookahead--;
			s.strstart++;
			if (bflush) {
				/*** FLUSH_BLOCK(s, 0); ***/
				flush_block_only(s, false);
				if (s.strm.avail_out === 0) return BS_NEED_MORE;
			}
		}
		s.insert = 0;
		if (flush === Z_FINISH) {
			/*** FLUSH_BLOCK(s, 1); ***/
			flush_block_only(s, true);
			if (s.strm.avail_out === 0) return BS_FINISH_STARTED;
			return BS_FINISH_DONE;
		}
		if (s.last_lit) {
			/*** FLUSH_BLOCK(s, 0); ***/
			flush_block_only(s, false);
			if (s.strm.avail_out === 0) return BS_NEED_MORE;
		}
		return BS_BLOCK_DONE;
	}
	function Config(good_length, max_lazy, nice_length, max_chain, func) {
		this.good_length = good_length;
		this.max_lazy = max_lazy;
		this.nice_length = nice_length;
		this.max_chain = max_chain;
		this.func = func;
	}
	var configuration_table = [
		new Config(0, 0, 0, 0, deflate_stored),
		new Config(4, 4, 8, 4, deflate_fast),
		new Config(4, 5, 16, 8, deflate_fast),
		new Config(4, 6, 32, 32, deflate_fast),
		new Config(4, 4, 16, 16, deflate_slow),
		new Config(8, 16, 32, 32, deflate_slow),
		new Config(8, 16, 128, 128, deflate_slow),
		new Config(8, 32, 128, 256, deflate_slow),
		new Config(32, 128, 258, 1024, deflate_slow),
		new Config(32, 258, 258, 4096, deflate_slow)
	];
	function lm_init(s) {
		s.window_size = 2 * s.w_size;
		/*** CLEAR_HASH(s); ***/
		zero(s.head);
		s.max_lazy_match = configuration_table[s.level].max_lazy;
		s.good_match = configuration_table[s.level].good_length;
		s.nice_match = configuration_table[s.level].nice_length;
		s.max_chain_length = configuration_table[s.level].max_chain;
		s.strstart = 0;
		s.block_start = 0;
		s.lookahead = 0;
		s.insert = 0;
		s.match_length = s.prev_length = MIN_MATCH - 1;
		s.match_available = 0;
		s.ins_h = 0;
	}
	function DeflateState() {
		this.strm = null;
		this.status = 0;
		this.pending_buf = null;
		this.pending_buf_size = 0;
		this.pending_out = 0;
		this.pending = 0;
		this.wrap = 0;
		this.gzhead = null;
		this.gzindex = 0;
		this.method = Z_DEFLATED;
		this.last_flush = -1;
		this.w_size = 0;
		this.w_bits = 0;
		this.w_mask = 0;
		this.window = null;
		this.window_size = 0;
		this.prev = null;
		this.head = null;
		this.ins_h = 0;
		this.hash_size = 0;
		this.hash_bits = 0;
		this.hash_mask = 0;
		this.hash_shift = 0;
		this.block_start = 0;
		this.match_length = 0;
		this.prev_match = 0;
		this.match_available = 0;
		this.strstart = 0;
		this.match_start = 0;
		this.lookahead = 0;
		this.prev_length = 0;
		this.max_chain_length = 0;
		this.max_lazy_match = 0;
		this.level = 0;
		this.strategy = 0;
		this.good_match = 0;
		this.nice_match = 0;
		this.dyn_ltree = new utils.Buf16(HEAP_SIZE * 2);
		this.dyn_dtree = new utils.Buf16((2 * D_CODES + 1) * 2);
		this.bl_tree = new utils.Buf16((2 * BL_CODES + 1) * 2);
		zero(this.dyn_ltree);
		zero(this.dyn_dtree);
		zero(this.bl_tree);
		this.l_desc = null;
		this.d_desc = null;
		this.bl_desc = null;
		this.bl_count = new utils.Buf16(MAX_BITS + 1);
		this.heap = new utils.Buf16(2 * L_CODES + 1);
		zero(this.heap);
		this.heap_len = 0;
		this.heap_max = 0;
		this.depth = new utils.Buf16(2 * L_CODES + 1);
		zero(this.depth);
		this.l_buf = 0;
		this.lit_bufsize = 0;
		this.last_lit = 0;
		this.d_buf = 0;
		this.opt_len = 0;
		this.static_len = 0;
		this.matches = 0;
		this.insert = 0;
		this.bi_buf = 0;
		this.bi_valid = 0;
	}
	function deflateResetKeep(strm) {
		var s;
		if (!strm || !strm.state) return err(strm, Z_STREAM_ERROR);
		strm.total_in = strm.total_out = 0;
		strm.data_type = Z_UNKNOWN;
		s = strm.state;
		s.pending = 0;
		s.pending_out = 0;
		if (s.wrap < 0) s.wrap = -s.wrap;
		s.status = s.wrap ? INIT_STATE : BUSY_STATE;
		strm.adler = s.wrap === 2 ? 0 : 1;
		s.last_flush = Z_NO_FLUSH;
		trees._tr_init(s);
		return Z_OK;
	}
	function deflateReset(strm) {
		var ret = deflateResetKeep(strm);
		if (ret === Z_OK) lm_init(strm.state);
		return ret;
	}
	function deflateSetHeader(strm, head) {
		if (!strm || !strm.state) return Z_STREAM_ERROR;
		if (strm.state.wrap !== 2) return Z_STREAM_ERROR;
		strm.state.gzhead = head;
		return Z_OK;
	}
	function deflateInit2(strm, level, method, windowBits, memLevel, strategy) {
		if (!strm) return Z_STREAM_ERROR;
		var wrap = 1;
		if (level === Z_DEFAULT_COMPRESSION) level = 6;
		if (windowBits < 0) {
			wrap = 0;
			windowBits = -windowBits;
		} else if (windowBits > 15) {
			wrap = 2;
			windowBits -= 16;
		}
		if (memLevel < 1 || memLevel > MAX_MEM_LEVEL || method !== Z_DEFLATED || windowBits < 8 || windowBits > 15 || level < 0 || level > 9 || strategy < 0 || strategy > Z_FIXED) return err(strm, Z_STREAM_ERROR);
		if (windowBits === 8) windowBits = 9;
		var s = new DeflateState();
		strm.state = s;
		s.strm = strm;
		s.wrap = wrap;
		s.gzhead = null;
		s.w_bits = windowBits;
		s.w_size = 1 << s.w_bits;
		s.w_mask = s.w_size - 1;
		s.hash_bits = memLevel + 7;
		s.hash_size = 1 << s.hash_bits;
		s.hash_mask = s.hash_size - 1;
		s.hash_shift = ~~((s.hash_bits + MIN_MATCH - 1) / MIN_MATCH);
		s.window = new utils.Buf8(s.w_size * 2);
		s.head = new utils.Buf16(s.hash_size);
		s.prev = new utils.Buf16(s.w_size);
		s.lit_bufsize = 1 << memLevel + 6;
		s.pending_buf_size = s.lit_bufsize * 4;
		s.pending_buf = new utils.Buf8(s.pending_buf_size);
		s.d_buf = 1 * s.lit_bufsize;
		s.l_buf = 3 * s.lit_bufsize;
		s.level = level;
		s.strategy = strategy;
		s.method = method;
		return deflateReset(strm);
	}
	function deflateInit(strm, level) {
		return deflateInit2(strm, level, Z_DEFLATED, MAX_WBITS, DEF_MEM_LEVEL, Z_DEFAULT_STRATEGY);
	}
	function deflate(strm, flush) {
		var old_flush, s;
		var beg, val;
		if (!strm || !strm.state || flush > Z_BLOCK || flush < 0) return strm ? err(strm, Z_STREAM_ERROR) : Z_STREAM_ERROR;
		s = strm.state;
		if (!strm.output || !strm.input && strm.avail_in !== 0 || s.status === FINISH_STATE && flush !== Z_FINISH) return err(strm, strm.avail_out === 0 ? Z_BUF_ERROR : Z_STREAM_ERROR);
		s.strm = strm;
		old_flush = s.last_flush;
		s.last_flush = flush;
		if (s.status === INIT_STATE) {
			if (s.wrap === 2) {
				strm.adler = 0;
				put_byte(s, 31);
				put_byte(s, 139);
				put_byte(s, 8);
				if (!s.gzhead) {
					put_byte(s, 0);
					put_byte(s, 0);
					put_byte(s, 0);
					put_byte(s, 0);
					put_byte(s, 0);
					put_byte(s, s.level === 9 ? 2 : s.strategy >= Z_HUFFMAN_ONLY || s.level < 2 ? 4 : 0);
					put_byte(s, OS_CODE);
					s.status = BUSY_STATE;
				} else {
					put_byte(s, (s.gzhead.text ? 1 : 0) + (s.gzhead.hcrc ? 2 : 0) + (!s.gzhead.extra ? 0 : 4) + (!s.gzhead.name ? 0 : 8) + (!s.gzhead.comment ? 0 : 16));
					put_byte(s, s.gzhead.time & 255);
					put_byte(s, s.gzhead.time >> 8 & 255);
					put_byte(s, s.gzhead.time >> 16 & 255);
					put_byte(s, s.gzhead.time >> 24 & 255);
					put_byte(s, s.level === 9 ? 2 : s.strategy >= Z_HUFFMAN_ONLY || s.level < 2 ? 4 : 0);
					put_byte(s, s.gzhead.os & 255);
					if (s.gzhead.extra && s.gzhead.extra.length) {
						put_byte(s, s.gzhead.extra.length & 255);
						put_byte(s, s.gzhead.extra.length >> 8 & 255);
					}
					if (s.gzhead.hcrc) strm.adler = crc32(strm.adler, s.pending_buf, s.pending, 0);
					s.gzindex = 0;
					s.status = EXTRA_STATE;
				}
			} else {
				var header = Z_DEFLATED + (s.w_bits - 8 << 4) << 8;
				var level_flags = -1;
				if (s.strategy >= Z_HUFFMAN_ONLY || s.level < 2) level_flags = 0;
				else if (s.level < 6) level_flags = 1;
				else if (s.level === 6) level_flags = 2;
				else level_flags = 3;
				header |= level_flags << 6;
				if (s.strstart !== 0) header |= PRESET_DICT;
				header += 31 - header % 31;
				s.status = BUSY_STATE;
				putShortMSB(s, header);
				if (s.strstart !== 0) {
					putShortMSB(s, strm.adler >>> 16);
					putShortMSB(s, strm.adler & 65535);
				}
				strm.adler = 1;
			}
		}
		if (s.status === EXTRA_STATE) {
			if (s.gzhead.extra) {
				beg = s.pending;
				while (s.gzindex < (s.gzhead.extra.length & 65535)) {
					if (s.pending === s.pending_buf_size) {
						if (s.gzhead.hcrc && s.pending > beg) strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
						flush_pending(strm);
						beg = s.pending;
						if (s.pending === s.pending_buf_size) break;
					}
					put_byte(s, s.gzhead.extra[s.gzindex] & 255);
					s.gzindex++;
				}
				if (s.gzhead.hcrc && s.pending > beg) strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
				if (s.gzindex === s.gzhead.extra.length) {
					s.gzindex = 0;
					s.status = NAME_STATE;
				}
			} else s.status = NAME_STATE;
		}
		if (s.status === NAME_STATE) {
			if (s.gzhead.name) {
				beg = s.pending;
				do {
					if (s.pending === s.pending_buf_size) {
						if (s.gzhead.hcrc && s.pending > beg) strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
						flush_pending(strm);
						beg = s.pending;
						if (s.pending === s.pending_buf_size) {
							val = 1;
							break;
						}
					}
					if (s.gzindex < s.gzhead.name.length) val = s.gzhead.name.charCodeAt(s.gzindex++) & 255;
					else val = 0;
					put_byte(s, val);
				} while (val !== 0);
				if (s.gzhead.hcrc && s.pending > beg) strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
				if (val === 0) {
					s.gzindex = 0;
					s.status = COMMENT_STATE;
				}
			} else s.status = COMMENT_STATE;
		}
		if (s.status === COMMENT_STATE) {
			if (s.gzhead.comment) {
				beg = s.pending;
				do {
					if (s.pending === s.pending_buf_size) {
						if (s.gzhead.hcrc && s.pending > beg) strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
						flush_pending(strm);
						beg = s.pending;
						if (s.pending === s.pending_buf_size) {
							val = 1;
							break;
						}
					}
					if (s.gzindex < s.gzhead.comment.length) val = s.gzhead.comment.charCodeAt(s.gzindex++) & 255;
					else val = 0;
					put_byte(s, val);
				} while (val !== 0);
				if (s.gzhead.hcrc && s.pending > beg) strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
				if (val === 0) s.status = HCRC_STATE;
			} else s.status = HCRC_STATE;
		}
		if (s.status === HCRC_STATE) {
			if (s.gzhead.hcrc) {
				if (s.pending + 2 > s.pending_buf_size) flush_pending(strm);
				if (s.pending + 2 <= s.pending_buf_size) {
					put_byte(s, strm.adler & 255);
					put_byte(s, strm.adler >> 8 & 255);
					strm.adler = 0;
					s.status = BUSY_STATE;
				}
			} else s.status = BUSY_STATE;
		}
		if (s.pending !== 0) {
			flush_pending(strm);
			if (strm.avail_out === 0) {
				s.last_flush = -1;
				return Z_OK;
			}
		} else if (strm.avail_in === 0 && rank(flush) <= rank(old_flush) && flush !== Z_FINISH) return err(strm, Z_BUF_ERROR);
		if (s.status === FINISH_STATE && strm.avail_in !== 0) return err(strm, Z_BUF_ERROR);
		if (strm.avail_in !== 0 || s.lookahead !== 0 || flush !== Z_NO_FLUSH && s.status !== FINISH_STATE) {
			var bstate = s.strategy === Z_HUFFMAN_ONLY ? deflate_huff(s, flush) : s.strategy === Z_RLE ? deflate_rle(s, flush) : configuration_table[s.level].func(s, flush);
			if (bstate === BS_FINISH_STARTED || bstate === BS_FINISH_DONE) s.status = FINISH_STATE;
			if (bstate === BS_NEED_MORE || bstate === BS_FINISH_STARTED) {
				if (strm.avail_out === 0) s.last_flush = -1;
				return Z_OK;
			}
			if (bstate === BS_BLOCK_DONE) {
				if (flush === Z_PARTIAL_FLUSH) trees._tr_align(s);
				else if (flush !== Z_BLOCK) {
					trees._tr_stored_block(s, 0, 0, false);
					if (flush === Z_FULL_FLUSH) {
						/*** CLEAR_HASH(s); ***/ zero(s.head);
						if (s.lookahead === 0) {
							s.strstart = 0;
							s.block_start = 0;
							s.insert = 0;
						}
					}
				}
				flush_pending(strm);
				if (strm.avail_out === 0) {
					s.last_flush = -1;
					return Z_OK;
				}
			}
		}
		if (flush !== Z_FINISH) return Z_OK;
		if (s.wrap <= 0) return Z_STREAM_END;
		if (s.wrap === 2) {
			put_byte(s, strm.adler & 255);
			put_byte(s, strm.adler >> 8 & 255);
			put_byte(s, strm.adler >> 16 & 255);
			put_byte(s, strm.adler >> 24 & 255);
			put_byte(s, strm.total_in & 255);
			put_byte(s, strm.total_in >> 8 & 255);
			put_byte(s, strm.total_in >> 16 & 255);
			put_byte(s, strm.total_in >> 24 & 255);
		} else {
			putShortMSB(s, strm.adler >>> 16);
			putShortMSB(s, strm.adler & 65535);
		}
		flush_pending(strm);
		if (s.wrap > 0) s.wrap = -s.wrap;
		return s.pending !== 0 ? Z_OK : Z_STREAM_END;
	}
	function deflateEnd(strm) {
		var status;
		if (!strm || !strm.state) return Z_STREAM_ERROR;
		status = strm.state.status;
		if (status !== INIT_STATE && status !== EXTRA_STATE && status !== NAME_STATE && status !== COMMENT_STATE && status !== HCRC_STATE && status !== BUSY_STATE && status !== FINISH_STATE) return err(strm, Z_STREAM_ERROR);
		strm.state = null;
		return status === BUSY_STATE ? err(strm, Z_DATA_ERROR) : Z_OK;
	}
	function deflateSetDictionary(strm, dictionary) {
		var dictLength = dictionary.length;
		var s;
		var str, n;
		var wrap;
		var avail;
		var next;
		var input;
		var tmpDict;
		if (!strm || !strm.state) return Z_STREAM_ERROR;
		s = strm.state;
		wrap = s.wrap;
		if (wrap === 2 || wrap === 1 && s.status !== INIT_STATE || s.lookahead) return Z_STREAM_ERROR;
		if (wrap === 1) strm.adler = adler32(strm.adler, dictionary, dictLength, 0);
		s.wrap = 0;
		if (dictLength >= s.w_size) {
			if (wrap === 0) {
				/*** CLEAR_HASH(s); ***/
				zero(s.head);
				s.strstart = 0;
				s.block_start = 0;
				s.insert = 0;
			}
			tmpDict = new utils.Buf8(s.w_size);
			utils.arraySet(tmpDict, dictionary, dictLength - s.w_size, s.w_size, 0);
			dictionary = tmpDict;
			dictLength = s.w_size;
		}
		avail = strm.avail_in;
		next = strm.next_in;
		input = strm.input;
		strm.avail_in = dictLength;
		strm.next_in = 0;
		strm.input = dictionary;
		fill_window(s);
		while (s.lookahead >= MIN_MATCH) {
			str = s.strstart;
			n = s.lookahead - (MIN_MATCH - 1);
			do {
				s.ins_h = (s.ins_h << s.hash_shift ^ s.window[str + MIN_MATCH - 1]) & s.hash_mask;
				s.prev[str & s.w_mask] = s.head[s.ins_h];
				s.head[s.ins_h] = str;
				str++;
			} while (--n);
			s.strstart = str;
			s.lookahead = MIN_MATCH - 1;
			fill_window(s);
		}
		s.strstart += s.lookahead;
		s.block_start = s.strstart;
		s.insert = s.lookahead;
		s.lookahead = 0;
		s.match_length = s.prev_length = MIN_MATCH - 1;
		s.match_available = 0;
		strm.next_in = next;
		strm.input = input;
		strm.avail_in = avail;
		s.wrap = wrap;
		return Z_OK;
	}
	exports.deflateInit = deflateInit;
	exports.deflateInit2 = deflateInit2;
	exports.deflateReset = deflateReset;
	exports.deflateResetKeep = deflateResetKeep;
	exports.deflateSetHeader = deflateSetHeader;
	exports.deflate = deflate;
	exports.deflateEnd = deflateEnd;
	exports.deflateSetDictionary = deflateSetDictionary;
	exports.deflateInfo = "pako deflate (from Nodeca project)";
}));
// node_modules/pako/lib/utils/strings.js
var require_strings = /* @__PURE__ */ __commonJSMin(((exports) => {
	var utils = require_common();
	var STR_APPLY_OK = true;
	var STR_APPLY_UIA_OK = true;
	try {
		String.fromCharCode.apply(null, [0]);
	} catch (__) {
		STR_APPLY_OK = false;
	}
	try {
		String.fromCharCode.apply(null, /* @__PURE__ */ new Uint8Array(1));
	} catch (__) {
		STR_APPLY_UIA_OK = false;
	}
	var _utf8len = new utils.Buf8(256);
	for (var q = 0; q < 256; q++) _utf8len[q] = q >= 252 ? 6 : q >= 248 ? 5 : q >= 240 ? 4 : q >= 224 ? 3 : q >= 192 ? 2 : 1;
	_utf8len[254] = _utf8len[254] = 1;
	exports.string2buf = function(str) {
		var buf, c, c2, m_pos, i, str_len = str.length, buf_len = 0;
		for (m_pos = 0; m_pos < str_len; m_pos++) {
			c = str.charCodeAt(m_pos);
			if ((c & 64512) === 55296 && m_pos + 1 < str_len) {
				c2 = str.charCodeAt(m_pos + 1);
				if ((c2 & 64512) === 56320) {
					c = 65536 + (c - 55296 << 10) + (c2 - 56320);
					m_pos++;
				}
			}
			buf_len += c < 128 ? 1 : c < 2048 ? 2 : c < 65536 ? 3 : 4;
		}
		buf = new utils.Buf8(buf_len);
		for (i = 0, m_pos = 0; i < buf_len; m_pos++) {
			c = str.charCodeAt(m_pos);
			if ((c & 64512) === 55296 && m_pos + 1 < str_len) {
				c2 = str.charCodeAt(m_pos + 1);
				if ((c2 & 64512) === 56320) {
					c = 65536 + (c - 55296 << 10) + (c2 - 56320);
					m_pos++;
				}
			}
			if (c < 128) buf[i++] = c;
			else if (c < 2048) {
				buf[i++] = 192 | c >>> 6;
				buf[i++] = 128 | c & 63;
			} else if (c < 65536) {
				buf[i++] = 224 | c >>> 12;
				buf[i++] = 128 | c >>> 6 & 63;
				buf[i++] = 128 | c & 63;
			} else {
				buf[i++] = 240 | c >>> 18;
				buf[i++] = 128 | c >>> 12 & 63;
				buf[i++] = 128 | c >>> 6 & 63;
				buf[i++] = 128 | c & 63;
			}
		}
		return buf;
	};
	function buf2binstring(buf, len) {
		if (len < 65534) {
			if (buf.subarray && STR_APPLY_UIA_OK || !buf.subarray && STR_APPLY_OK) return String.fromCharCode.apply(null, utils.shrinkBuf(buf, len));
		}
		var result = "";
		for (var i = 0; i < len; i++) result += String.fromCharCode(buf[i]);
		return result;
	}
	exports.buf2binstring = function(buf) {
		return buf2binstring(buf, buf.length);
	};
	exports.binstring2buf = function(str) {
		var buf = new utils.Buf8(str.length);
		for (var i = 0, len = buf.length; i < len; i++) buf[i] = str.charCodeAt(i);
		return buf;
	};
	exports.buf2string = function(buf, max) {
		var i, out, c, c_len;
		var len = max || buf.length;
		var utf16buf = new Array(len * 2);
		for (out = 0, i = 0; i < len;) {
			c = buf[i++];
			if (c < 128) {
				utf16buf[out++] = c;
				continue;
			}
			c_len = _utf8len[c];
			if (c_len > 4) {
				utf16buf[out++] = 65533;
				i += c_len - 1;
				continue;
			}
			c &= c_len === 2 ? 31 : c_len === 3 ? 15 : 7;
			while (c_len > 1 && i < len) {
				c = c << 6 | buf[i++] & 63;
				c_len--;
			}
			if (c_len > 1) {
				utf16buf[out++] = 65533;
				continue;
			}
			if (c < 65536) utf16buf[out++] = c;
			else {
				c -= 65536;
				utf16buf[out++] = 55296 | c >> 10 & 1023;
				utf16buf[out++] = 56320 | c & 1023;
			}
		}
		return buf2binstring(utf16buf, out);
	};
	exports.utf8border = function(buf, max) {
		var pos;
		max = max || buf.length;
		if (max > buf.length) max = buf.length;
		pos = max - 1;
		while (pos >= 0 && (buf[pos] & 192) === 128) pos--;
		if (pos < 0) return max;
		if (pos === 0) return max;
		return pos + _utf8len[buf[pos]] > max ? pos : max;
	};
}));
// node_modules/pako/lib/zlib/zstream.js
var require_zstream = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	function ZStream() {
		this.input = null;
		this.next_in = 0;
		this.avail_in = 0;
		this.total_in = 0;
		this.output = null;
		this.next_out = 0;
		this.avail_out = 0;
		this.total_out = 0;
		this.msg = "";
		this.state = null;
		this.data_type = 2;
		this.adler = 0;
	}
	module.exports = ZStream;
}));
// node_modules/pako/lib/deflate.js
var require_deflate = /* @__PURE__ */ __commonJSMin(((exports) => {
	var zlib_deflate = require_deflate$1();
	var utils = require_common();
	var strings = require_strings();
	var msg = require_messages();
	var ZStream = require_zstream();
	var toString = Object.prototype.toString;
	var Z_NO_FLUSH = 0;
	var Z_FINISH = 4;
	var Z_OK = 0;
	var Z_STREAM_END = 1;
	var Z_SYNC_FLUSH = 2;
	var Z_DEFAULT_COMPRESSION = -1;
	var Z_DEFAULT_STRATEGY = 0;
	var Z_DEFLATED = 8;
	/**
	* class Deflate
	*
	* Generic JS-style wrapper for zlib calls. If you don't need
	* streaming behaviour - use more simple functions: [[deflate]],
	* [[deflateRaw]] and [[gzip]].
	**/
	/**
	* Deflate.result -> Uint8Array|Array
	*
	* Compressed result, generated by default [[Deflate#onData]]
	* and [[Deflate#onEnd]] handlers. Filled after you push last chunk
	* (call [[Deflate#push]] with `Z_FINISH` / `true` param)  or if you
	* push a chunk with explicit flush (call [[Deflate#push]] with
	* `Z_SYNC_FLUSH` param).
	**/
	/**
	* Deflate.err -> Number
	*
	* Error code after deflate finished. 0 (Z_OK) on success.
	* You will not need it in real life, because deflate errors
	* are possible only on wrong options or bad `onData` / `onEnd`
	* custom handlers.
	**/
	/**
	* Deflate.msg -> String
	*
	* Error message, if [[Deflate.err]] != 0
	**/
	/**
	* new Deflate(options)
	* - options (Object): zlib deflate options.
	*
	* Creates new deflator instance with specified params. Throws exception
	* on bad params. Supported options:
	*
	* - `level`
	* - `windowBits`
	* - `memLevel`
	* - `strategy`
	* - `dictionary`
	*
	* [http://zlib.net/manual.html#Advanced](http://zlib.net/manual.html#Advanced)
	* for more information on these.
	*
	* Additional options, for internal needs:
	*
	* - `chunkSize` - size of generated data chunks (16K by default)
	* - `raw` (Boolean) - do raw deflate
	* - `gzip` (Boolean) - create gzip wrapper
	* - `to` (String) - if equal to 'string', then result will be "binary string"
	*    (each char code [0..255])
	* - `header` (Object) - custom header for gzip
	*   - `text` (Boolean) - true if compressed data believed to be text
	*   - `time` (Number) - modification time, unix timestamp
	*   - `os` (Number) - operation system code
	*   - `extra` (Array) - array of bytes with extra data (max 65536)
	*   - `name` (String) - file name (binary string)
	*   - `comment` (String) - comment (binary string)
	*   - `hcrc` (Boolean) - true if header crc should be added
	*
	* ##### Example:
	*
	* ```javascript
	* var pako = require('pako')
	*   , chunk1 = Uint8Array([1,2,3,4,5,6,7,8,9])
	*   , chunk2 = Uint8Array([10,11,12,13,14,15,16,17,18,19]);
	*
	* var deflate = new pako.Deflate({ level: 3});
	*
	* deflate.push(chunk1, false);
	* deflate.push(chunk2, true);  // true -> last chunk
	*
	* if (deflate.err) { throw new Error(deflate.err); }
	*
	* console.log(deflate.result);
	* ```
	**/
	function Deflate(options) {
		if (!(this instanceof Deflate)) return new Deflate(options);
		this.options = utils.assign({
			level: Z_DEFAULT_COMPRESSION,
			method: Z_DEFLATED,
			chunkSize: 16384,
			windowBits: 15,
			memLevel: 8,
			strategy: Z_DEFAULT_STRATEGY,
			to: ""
		}, options || {});
		var opt = this.options;
		if (opt.raw && opt.windowBits > 0) opt.windowBits = -opt.windowBits;
		else if (opt.gzip && opt.windowBits > 0 && opt.windowBits < 16) opt.windowBits += 16;
		this.err = 0;
		this.msg = "";
		this.ended = false;
		this.chunks = [];
		this.strm = new ZStream();
		this.strm.avail_out = 0;
		var status = zlib_deflate.deflateInit2(this.strm, opt.level, opt.method, opt.windowBits, opt.memLevel, opt.strategy);
		if (status !== Z_OK) throw new Error(msg[status]);
		if (opt.header) zlib_deflate.deflateSetHeader(this.strm, opt.header);
		if (opt.dictionary) {
			var dict;
			if (typeof opt.dictionary === "string") dict = strings.string2buf(opt.dictionary);
			else if (toString.call(opt.dictionary) === "[object ArrayBuffer]") dict = new Uint8Array(opt.dictionary);
			else dict = opt.dictionary;
			status = zlib_deflate.deflateSetDictionary(this.strm, dict);
			if (status !== Z_OK) throw new Error(msg[status]);
			this._dict_set = true;
		}
	}
	/**
	* Deflate#push(data[, mode]) -> Boolean
	* - data (Uint8Array|Array|ArrayBuffer|String): input data. Strings will be
	*   converted to utf8 byte sequence.
	* - mode (Number|Boolean): 0..6 for corresponding Z_NO_FLUSH..Z_TREE modes.
	*   See constants. Skipped or `false` means Z_NO_FLUSH, `true` means Z_FINISH.
	*
	* Sends input data to deflate pipe, generating [[Deflate#onData]] calls with
	* new compressed chunks. Returns `true` on success. The last data block must have
	* mode Z_FINISH (or `true`). That will flush internal pending buffers and call
	* [[Deflate#onEnd]]. For interim explicit flushes (without ending the stream) you
	* can use mode Z_SYNC_FLUSH, keeping the compression context.
	*
	* On fail call [[Deflate#onEnd]] with error code and return false.
	*
	* We strongly recommend to use `Uint8Array` on input for best speed (output
	* array format is detected automatically). Also, don't skip last param and always
	* use the same type in your code (boolean or number). That will improve JS speed.
	*
	* For regular `Array`-s make sure all elements are [0..255].
	*
	* ##### Example
	*
	* ```javascript
	* push(chunk, false); // push one of data chunks
	* ...
	* push(chunk, true);  // push last chunk
	* ```
	**/
	Deflate.prototype.push = function(data, mode) {
		var strm = this.strm;
		var chunkSize = this.options.chunkSize;
		var status, _mode;
		if (this.ended) return false;
		_mode = mode === ~~mode ? mode : mode === true ? Z_FINISH : Z_NO_FLUSH;
		if (typeof data === "string") strm.input = strings.string2buf(data);
		else if (toString.call(data) === "[object ArrayBuffer]") strm.input = new Uint8Array(data);
		else strm.input = data;
		strm.next_in = 0;
		strm.avail_in = strm.input.length;
		do {
			if (strm.avail_out === 0) {
				strm.output = new utils.Buf8(chunkSize);
				strm.next_out = 0;
				strm.avail_out = chunkSize;
			}
			status = zlib_deflate.deflate(strm, _mode);
			if (status !== Z_STREAM_END && status !== Z_OK) {
				this.onEnd(status);
				this.ended = true;
				return false;
			}
			if (strm.avail_out === 0 || strm.avail_in === 0 && (_mode === Z_FINISH || _mode === Z_SYNC_FLUSH)) {
				if (this.options.to === "string") this.onData(strings.buf2binstring(utils.shrinkBuf(strm.output, strm.next_out)));
				else this.onData(utils.shrinkBuf(strm.output, strm.next_out));
			}
		} while ((strm.avail_in > 0 || strm.avail_out === 0) && status !== Z_STREAM_END);
		if (_mode === Z_FINISH) {
			status = zlib_deflate.deflateEnd(this.strm);
			this.onEnd(status);
			this.ended = true;
			return status === Z_OK;
		}
		if (_mode === Z_SYNC_FLUSH) {
			this.onEnd(Z_OK);
			strm.avail_out = 0;
			return true;
		}
		return true;
	};
	/**
	* Deflate#onData(chunk) -> Void
	* - chunk (Uint8Array|Array|String): output data. Type of array depends
	*   on js engine support. When string output requested, each chunk
	*   will be string.
	*
	* By default, stores data blocks in `chunks[]` property and glue
	* those in `onEnd`. Override this handler, if you need another behaviour.
	**/
	Deflate.prototype.onData = function(chunk) {
		this.chunks.push(chunk);
	};
	/**
	* Deflate#onEnd(status) -> Void
	* - status (Number): deflate status. 0 (Z_OK) on success,
	*   other if not.
	*
	* Called once after you tell deflate that the input stream is
	* complete (Z_FINISH) or should be flushed (Z_SYNC_FLUSH)
	* or if an error happened. By default - join collected chunks,
	* free memory and fill `results` / `err` properties.
	**/
	Deflate.prototype.onEnd = function(status) {
		if (status === Z_OK) {
			if (this.options.to === "string") this.result = this.chunks.join("");
			else this.result = utils.flattenChunks(this.chunks);
		}
		this.chunks = [];
		this.err = status;
		this.msg = this.strm.msg;
	};
	/**
	* deflate(data[, options]) -> Uint8Array|Array|String
	* - data (Uint8Array|Array|String): input data to compress.
	* - options (Object): zlib deflate options.
	*
	* Compress `data` with deflate algorithm and `options`.
	*
	* Supported options are:
	*
	* - level
	* - windowBits
	* - memLevel
	* - strategy
	* - dictionary
	*
	* [http://zlib.net/manual.html#Advanced](http://zlib.net/manual.html#Advanced)
	* for more information on these.
	*
	* Sugar (options):
	*
	* - `raw` (Boolean) - say that we work with raw stream, if you don't wish to specify
	*   negative windowBits implicitly.
	* - `to` (String) - if equal to 'string', then result will be "binary string"
	*    (each char code [0..255])
	*
	* ##### Example:
	*
	* ```javascript
	* var pako = require('pako')
	*   , data = Uint8Array([1,2,3,4,5,6,7,8,9]);
	*
	* console.log(pako.deflate(data));
	* ```
	**/
	function deflate(input, options) {
		var deflator = new Deflate(options);
		deflator.push(input, true);
		if (deflator.err) throw deflator.msg || msg[deflator.err];
		return deflator.result;
	}
	/**
	* deflateRaw(data[, options]) -> Uint8Array|Array|String
	* - data (Uint8Array|Array|String): input data to compress.
	* - options (Object): zlib deflate options.
	*
	* The same as [[deflate]], but creates raw data, without wrapper
	* (header and adler32 crc).
	**/
	function deflateRaw(input, options) {
		options = options || {};
		options.raw = true;
		return deflate(input, options);
	}
	/**
	* gzip(data[, options]) -> Uint8Array|Array|String
	* - data (Uint8Array|Array|String): input data to compress.
	* - options (Object): zlib deflate options.
	*
	* The same as [[deflate]], but create gzip wrapper instead of
	* deflate one.
	**/
	function gzip(input, options) {
		options = options || {};
		options.gzip = true;
		return deflate(input, options);
	}
	exports.Deflate = Deflate;
	exports.deflate = deflate;
	exports.deflateRaw = deflateRaw;
	exports.gzip = gzip;
}));
// node_modules/pako/lib/zlib/inffast.js
var require_inffast = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BAD = 30;
	var TYPE = 12;
	module.exports = function inflate_fast(strm, start) {
		var state;
		var _in;
		var last;
		var _out;
		var beg;
		var end;
		var dmax;
		var wsize;
		var whave;
		var wnext;
		var s_window;
		var hold;
		var bits;
		var lcode;
		var dcode;
		var lmask;
		var dmask;
		var here;
		var op;
		var len;
		var dist;
		var from;
		var from_source;
		var input, output;
		state = strm.state;
		_in = strm.next_in;
		input = strm.input;
		last = _in + (strm.avail_in - 5);
		_out = strm.next_out;
		output = strm.output;
		beg = _out - (start - strm.avail_out);
		end = _out + (strm.avail_out - 257);
		dmax = state.dmax;
		wsize = state.wsize;
		whave = state.whave;
		wnext = state.wnext;
		s_window = state.window;
		hold = state.hold;
		bits = state.bits;
		lcode = state.lencode;
		dcode = state.distcode;
		lmask = (1 << state.lenbits) - 1;
		dmask = (1 << state.distbits) - 1;
		top: do {
			if (bits < 15) {
				hold += input[_in++] << bits;
				bits += 8;
				hold += input[_in++] << bits;
				bits += 8;
			}
			here = lcode[hold & lmask];
			dolen: for (;;) {
				op = here >>> 24;
				hold >>>= op;
				bits -= op;
				op = here >>> 16 & 255;
				if (op === 0) output[_out++] = here & 65535;
				else if (op & 16) {
					len = here & 65535;
					op &= 15;
					if (op) {
						if (bits < op) {
							hold += input[_in++] << bits;
							bits += 8;
						}
						len += hold & (1 << op) - 1;
						hold >>>= op;
						bits -= op;
					}
					if (bits < 15) {
						hold += input[_in++] << bits;
						bits += 8;
						hold += input[_in++] << bits;
						bits += 8;
					}
					here = dcode[hold & dmask];
					dodist: for (;;) {
						op = here >>> 24;
						hold >>>= op;
						bits -= op;
						op = here >>> 16 & 255;
						if (op & 16) {
							dist = here & 65535;
							op &= 15;
							if (bits < op) {
								hold += input[_in++] << bits;
								bits += 8;
								if (bits < op) {
									hold += input[_in++] << bits;
									bits += 8;
								}
							}
							dist += hold & (1 << op) - 1;
							if (dist > dmax) {
								strm.msg = "invalid distance too far back";
								state.mode = BAD;
								break top;
							}
							hold >>>= op;
							bits -= op;
							op = _out - beg;
							if (dist > op) {
								op = dist - op;
								if (op > whave) {
									if (state.sane) {
										strm.msg = "invalid distance too far back";
										state.mode = BAD;
										break top;
									}
								}
								from = 0;
								from_source = s_window;
								if (wnext === 0) {
									from += wsize - op;
									if (op < len) {
										len -= op;
										do
											output[_out++] = s_window[from++];
										while (--op);
										from = _out - dist;
										from_source = output;
									}
								} else if (wnext < op) {
									from += wsize + wnext - op;
									op -= wnext;
									if (op < len) {
										len -= op;
										do
											output[_out++] = s_window[from++];
										while (--op);
										from = 0;
										if (wnext < len) {
											op = wnext;
											len -= op;
											do
												output[_out++] = s_window[from++];
											while (--op);
											from = _out - dist;
											from_source = output;
										}
									}
								} else {
									from += wnext - op;
									if (op < len) {
										len -= op;
										do
											output[_out++] = s_window[from++];
										while (--op);
										from = _out - dist;
										from_source = output;
									}
								}
								while (len > 2) {
									output[_out++] = from_source[from++];
									output[_out++] = from_source[from++];
									output[_out++] = from_source[from++];
									len -= 3;
								}
								if (len) {
									output[_out++] = from_source[from++];
									if (len > 1) output[_out++] = from_source[from++];
								}
							} else {
								from = _out - dist;
								do {
									output[_out++] = output[from++];
									output[_out++] = output[from++];
									output[_out++] = output[from++];
									len -= 3;
								} while (len > 2);
								if (len) {
									output[_out++] = output[from++];
									if (len > 1) output[_out++] = output[from++];
								}
							}
						} else if ((op & 64) === 0) {
							here = dcode[(here & 65535) + (hold & (1 << op) - 1)];
							continue dodist;
						} else {
							strm.msg = "invalid distance code";
							state.mode = BAD;
							break top;
						}
						break;
					}
				} else if ((op & 64) === 0) {
					here = lcode[(here & 65535) + (hold & (1 << op) - 1)];
					continue dolen;
				} else if (op & 32) {
					state.mode = TYPE;
					break top;
				} else {
					strm.msg = "invalid literal/length code";
					state.mode = BAD;
					break top;
				}
				break;
			}
		} while (_in < last && _out < end);
		len = bits >> 3;
		_in -= len;
		bits -= len << 3;
		hold &= (1 << bits) - 1;
		strm.next_in = _in;
		strm.next_out = _out;
		strm.avail_in = _in < last ? 5 + (last - _in) : 5 - (_in - last);
		strm.avail_out = _out < end ? 257 + (end - _out) : 257 - (_out - end);
		state.hold = hold;
		state.bits = bits;
	};
}));
// node_modules/pako/lib/zlib/inftrees.js
var require_inftrees = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var utils = require_common();
	var MAXBITS = 15;
	var ENOUGH_LENS = 852;
	var ENOUGH_DISTS = 592;
	var CODES = 0;
	var LENS = 1;
	var DISTS = 2;
	var lbase = [
		3,
		4,
		5,
		6,
		7,
		8,
		9,
		10,
		11,
		13,
		15,
		17,
		19,
		23,
		27,
		31,
		35,
		43,
		51,
		59,
		67,
		83,
		99,
		115,
		131,
		163,
		195,
		227,
		258,
		0,
		0
	];
	var lext = [
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		17,
		17,
		17,
		17,
		18,
		18,
		18,
		18,
		19,
		19,
		19,
		19,
		20,
		20,
		20,
		20,
		21,
		21,
		21,
		21,
		16,
		72,
		78
	];
	var dbase = [
		1,
		2,
		3,
		4,
		5,
		7,
		9,
		13,
		17,
		25,
		33,
		49,
		65,
		97,
		129,
		193,
		257,
		385,
		513,
		769,
		1025,
		1537,
		2049,
		3073,
		4097,
		6145,
		8193,
		12289,
		16385,
		24577,
		0,
		0
	];
	var dext = [
		16,
		16,
		16,
		16,
		17,
		17,
		18,
		18,
		19,
		19,
		20,
		20,
		21,
		21,
		22,
		22,
		23,
		23,
		24,
		24,
		25,
		25,
		26,
		26,
		27,
		27,
		28,
		28,
		29,
		29,
		64,
		64
	];
	module.exports = function inflate_table(type, lens, lens_index, codes, table, table_index, work, opts) {
		var bits = opts.bits;
		var len = 0;
		var sym = 0;
		var min = 0, max = 0;
		var root = 0;
		var curr = 0;
		var drop = 0;
		var left = 0;
		var used = 0;
		var huff = 0;
		var incr;
		var fill;
		var low;
		var mask;
		var next;
		var base = null;
		var base_index = 0;
		var end;
		var count = new utils.Buf16(MAXBITS + 1);
		var offs = new utils.Buf16(MAXBITS + 1);
		var extra = null;
		var extra_index = 0;
		var here_bits, here_op, here_val;
		for (len = 0; len <= MAXBITS; len++) count[len] = 0;
		for (sym = 0; sym < codes; sym++) count[lens[lens_index + sym]]++;
		root = bits;
		for (max = MAXBITS; max >= 1; max--) if (count[max] !== 0) break;
		if (root > max) root = max;
		if (max === 0) {
			table[table_index++] = 20971520;
			table[table_index++] = 20971520;
			opts.bits = 1;
			return 0;
		}
		for (min = 1; min < max; min++) if (count[min] !== 0) break;
		if (root < min) root = min;
		left = 1;
		for (len = 1; len <= MAXBITS; len++) {
			left <<= 1;
			left -= count[len];
			if (left < 0) return -1;
		}
		if (left > 0 && (type === CODES || max !== 1)) return -1;
		offs[1] = 0;
		for (len = 1; len < MAXBITS; len++) offs[len + 1] = offs[len] + count[len];
		for (sym = 0; sym < codes; sym++) if (lens[lens_index + sym] !== 0) work[offs[lens[lens_index + sym]]++] = sym;
		if (type === CODES) {
			base = extra = work;
			end = 19;
		} else if (type === LENS) {
			base = lbase;
			base_index -= 257;
			extra = lext;
			extra_index -= 257;
			end = 256;
		} else {
			base = dbase;
			extra = dext;
			end = -1;
		}
		huff = 0;
		sym = 0;
		len = min;
		next = table_index;
		curr = root;
		drop = 0;
		low = -1;
		used = 1 << root;
		mask = used - 1;
		if (type === LENS && used > ENOUGH_LENS || type === DISTS && used > ENOUGH_DISTS) return 1;
		for (;;) {
			here_bits = len - drop;
			if (work[sym] < end) {
				here_op = 0;
				here_val = work[sym];
			} else if (work[sym] > end) {
				here_op = extra[extra_index + work[sym]];
				here_val = base[base_index + work[sym]];
			} else {
				here_op = 96;
				here_val = 0;
			}
			incr = 1 << len - drop;
			fill = 1 << curr;
			min = fill;
			do {
				fill -= incr;
				table[next + (huff >> drop) + fill] = here_bits << 24 | here_op << 16 | here_val | 0;
			} while (fill !== 0);
			incr = 1 << len - 1;
			while (huff & incr) incr >>= 1;
			if (incr !== 0) {
				huff &= incr - 1;
				huff += incr;
			} else huff = 0;
			sym++;
			if (--count[len] === 0) {
				if (len === max) break;
				len = lens[lens_index + work[sym]];
			}
			if (len > root && (huff & mask) !== low) {
				if (drop === 0) drop = root;
				next += min;
				curr = len - drop;
				left = 1 << curr;
				while (curr + drop < max) {
					left -= count[curr + drop];
					if (left <= 0) break;
					curr++;
					left <<= 1;
				}
				used += 1 << curr;
				if (type === LENS && used > ENOUGH_LENS || type === DISTS && used > ENOUGH_DISTS) return 1;
				low = huff & mask;
				table[low] = root << 24 | curr << 16 | next - table_index | 0;
			}
		}
		if (huff !== 0) table[next + huff] = len - drop << 24 | 4194304;
		opts.bits = root;
		return 0;
	};
}));
// node_modules/pako/lib/zlib/inflate.js
var require_inflate$1 = /* @__PURE__ */ __commonJSMin(((exports) => {
	var utils = require_common();
	var adler32 = require_adler32();
	var crc32 = require_crc32();
	var inflate_fast = require_inffast();
	var inflate_table = require_inftrees();
	var CODES = 0;
	var LENS = 1;
	var DISTS = 2;
	var Z_FINISH = 4;
	var Z_BLOCK = 5;
	var Z_TREES = 6;
	var Z_OK = 0;
	var Z_STREAM_END = 1;
	var Z_NEED_DICT = 2;
	var Z_STREAM_ERROR = -2;
	var Z_DATA_ERROR = -3;
	var Z_MEM_ERROR = -4;
	var Z_BUF_ERROR = -5;
	var Z_DEFLATED = 8;
	var HEAD = 1;
	var FLAGS = 2;
	var TIME = 3;
	var OS = 4;
	var EXLEN = 5;
	var EXTRA = 6;
	var NAME = 7;
	var COMMENT = 8;
	var HCRC = 9;
	var DICTID = 10;
	var DICT = 11;
	var TYPE = 12;
	var TYPEDO = 13;
	var STORED = 14;
	var COPY_ = 15;
	var COPY = 16;
	var TABLE = 17;
	var LENLENS = 18;
	var CODELENS = 19;
	var LEN_ = 20;
	var LEN = 21;
	var LENEXT = 22;
	var DIST = 23;
	var DISTEXT = 24;
	var MATCH = 25;
	var LIT = 26;
	var CHECK = 27;
	var LENGTH = 28;
	var DONE = 29;
	var BAD = 30;
	var MEM = 31;
	var SYNC = 32;
	var ENOUGH_LENS = 852;
	var ENOUGH_DISTS = 592;
	var DEF_WBITS = 15;
	function zswap32(q) {
		return (q >>> 24 & 255) + (q >>> 8 & 65280) + ((q & 65280) << 8) + ((q & 255) << 24);
	}
	function InflateState() {
		this.mode = 0;
		this.last = false;
		this.wrap = 0;
		this.havedict = false;
		this.flags = 0;
		this.dmax = 0;
		this.check = 0;
		this.total = 0;
		this.head = null;
		this.wbits = 0;
		this.wsize = 0;
		this.whave = 0;
		this.wnext = 0;
		this.window = null;
		this.hold = 0;
		this.bits = 0;
		this.length = 0;
		this.offset = 0;
		this.extra = 0;
		this.lencode = null;
		this.distcode = null;
		this.lenbits = 0;
		this.distbits = 0;
		this.ncode = 0;
		this.nlen = 0;
		this.ndist = 0;
		this.have = 0;
		this.next = null;
		this.lens = new utils.Buf16(320);
		this.work = new utils.Buf16(288);
		this.lendyn = null;
		this.distdyn = null;
		this.sane = 0;
		this.back = 0;
		this.was = 0;
	}
	function inflateResetKeep(strm) {
		var state;
		if (!strm || !strm.state) return Z_STREAM_ERROR;
		state = strm.state;
		strm.total_in = strm.total_out = state.total = 0;
		strm.msg = "";
		if (state.wrap) strm.adler = state.wrap & 1;
		state.mode = HEAD;
		state.last = 0;
		state.havedict = 0;
		state.dmax = 32768;
		state.head = null;
		state.hold = 0;
		state.bits = 0;
		state.lencode = state.lendyn = new utils.Buf32(ENOUGH_LENS);
		state.distcode = state.distdyn = new utils.Buf32(ENOUGH_DISTS);
		state.sane = 1;
		state.back = -1;
		return Z_OK;
	}
	function inflateReset(strm) {
		var state;
		if (!strm || !strm.state) return Z_STREAM_ERROR;
		state = strm.state;
		state.wsize = 0;
		state.whave = 0;
		state.wnext = 0;
		return inflateResetKeep(strm);
	}
	function inflateReset2(strm, windowBits) {
		var wrap;
		var state;
		if (!strm || !strm.state) return Z_STREAM_ERROR;
		state = strm.state;
		if (windowBits < 0) {
			wrap = 0;
			windowBits = -windowBits;
		} else {
			wrap = (windowBits >> 4) + 1;
			if (windowBits < 48) windowBits &= 15;
		}
		if (windowBits && (windowBits < 8 || windowBits > 15)) return Z_STREAM_ERROR;
		if (state.window !== null && state.wbits !== windowBits) state.window = null;
		state.wrap = wrap;
		state.wbits = windowBits;
		return inflateReset(strm);
	}
	function inflateInit2(strm, windowBits) {
		var ret;
		var state;
		if (!strm) return Z_STREAM_ERROR;
		state = new InflateState();
		strm.state = state;
		state.window = null;
		ret = inflateReset2(strm, windowBits);
		if (ret !== Z_OK) strm.state = null;
		return ret;
	}
	function inflateInit(strm) {
		return inflateInit2(strm, DEF_WBITS);
	}
	var virgin = true;
	var lenfix;
	var distfix;
	function fixedtables(state) {
		if (virgin) {
			var sym;
			lenfix = new utils.Buf32(512);
			distfix = new utils.Buf32(32);
			sym = 0;
			while (sym < 144) state.lens[sym++] = 8;
			while (sym < 256) state.lens[sym++] = 9;
			while (sym < 280) state.lens[sym++] = 7;
			while (sym < 288) state.lens[sym++] = 8;
			inflate_table(LENS, state.lens, 0, 288, lenfix, 0, state.work, { bits: 9 });
			sym = 0;
			while (sym < 32) state.lens[sym++] = 5;
			inflate_table(DISTS, state.lens, 0, 32, distfix, 0, state.work, { bits: 5 });
			virgin = false;
		}
		state.lencode = lenfix;
		state.lenbits = 9;
		state.distcode = distfix;
		state.distbits = 5;
	}
	function updatewindow(strm, src, end, copy) {
		var dist;
		var state = strm.state;
		if (state.window === null) {
			state.wsize = 1 << state.wbits;
			state.wnext = 0;
			state.whave = 0;
			state.window = new utils.Buf8(state.wsize);
		}
		if (copy >= state.wsize) {
			utils.arraySet(state.window, src, end - state.wsize, state.wsize, 0);
			state.wnext = 0;
			state.whave = state.wsize;
		} else {
			dist = state.wsize - state.wnext;
			if (dist > copy) dist = copy;
			utils.arraySet(state.window, src, end - copy, dist, state.wnext);
			copy -= dist;
			if (copy) {
				utils.arraySet(state.window, src, end - copy, copy, 0);
				state.wnext = copy;
				state.whave = state.wsize;
			} else {
				state.wnext += dist;
				if (state.wnext === state.wsize) state.wnext = 0;
				if (state.whave < state.wsize) state.whave += dist;
			}
		}
		return 0;
	}
	function inflate(strm, flush) {
		var state;
		var input, output;
		var next;
		var put;
		var have, left;
		var hold;
		var bits;
		var _in, _out;
		var copy;
		var from;
		var from_source;
		var here = 0;
		var here_bits, here_op, here_val;
		var last_bits, last_op, last_val;
		var len;
		var ret;
		var hbuf = new utils.Buf8(4);
		var opts;
		var n;
		var order = [
			16,
			17,
			18,
			0,
			8,
			7,
			9,
			6,
			10,
			5,
			11,
			4,
			12,
			3,
			13,
			2,
			14,
			1,
			15
		];
		if (!strm || !strm.state || !strm.output || !strm.input && strm.avail_in !== 0) return Z_STREAM_ERROR;
		state = strm.state;
		if (state.mode === TYPE) state.mode = TYPEDO;
		put = strm.next_out;
		output = strm.output;
		left = strm.avail_out;
		next = strm.next_in;
		input = strm.input;
		have = strm.avail_in;
		hold = state.hold;
		bits = state.bits;
		_in = have;
		_out = left;
		ret = Z_OK;
		inf_leave: for (;;) switch (state.mode) {
			case HEAD:
				if (state.wrap === 0) {
					state.mode = TYPEDO;
					break;
				}
				while (bits < 16) {
					if (have === 0) break inf_leave;
					have--;
					hold += input[next++] << bits;
					bits += 8;
				}
				if (state.wrap & 2 && hold === 35615) {
					state.check = 0;
					hbuf[0] = hold & 255;
					hbuf[1] = hold >>> 8 & 255;
					state.check = crc32(state.check, hbuf, 2, 0);
					hold = 0;
					bits = 0;
					state.mode = FLAGS;
					break;
				}
				state.flags = 0;
				if (state.head) state.head.done = false;
				if (!(state.wrap & 1) || (((hold & 255) << 8) + (hold >> 8)) % 31) {
					strm.msg = "incorrect header check";
					state.mode = BAD;
					break;
				}
				if ((hold & 15) !== Z_DEFLATED) {
					strm.msg = "unknown compression method";
					state.mode = BAD;
					break;
				}
				hold >>>= 4;
				bits -= 4;
				len = (hold & 15) + 8;
				if (state.wbits === 0) state.wbits = len;
				else if (len > state.wbits) {
					strm.msg = "invalid window size";
					state.mode = BAD;
					break;
				}
				state.dmax = 1 << len;
				strm.adler = state.check = 1;
				state.mode = hold & 512 ? DICTID : TYPE;
				hold = 0;
				bits = 0;
				break;
			case FLAGS:
				while (bits < 16) {
					if (have === 0) break inf_leave;
					have--;
					hold += input[next++] << bits;
					bits += 8;
				}
				state.flags = hold;
				if ((state.flags & 255) !== Z_DEFLATED) {
					strm.msg = "unknown compression method";
					state.mode = BAD;
					break;
				}
				if (state.flags & 57344) {
					strm.msg = "unknown header flags set";
					state.mode = BAD;
					break;
				}
				if (state.head) state.head.text = hold >> 8 & 1;
				if (state.flags & 512) {
					hbuf[0] = hold & 255;
					hbuf[1] = hold >>> 8 & 255;
					state.check = crc32(state.check, hbuf, 2, 0);
				}
				hold = 0;
				bits = 0;
				state.mode = TIME;
			case TIME:
				while (bits < 32) {
					if (have === 0) break inf_leave;
					have--;
					hold += input[next++] << bits;
					bits += 8;
				}
				if (state.head) state.head.time = hold;
				if (state.flags & 512) {
					hbuf[0] = hold & 255;
					hbuf[1] = hold >>> 8 & 255;
					hbuf[2] = hold >>> 16 & 255;
					hbuf[3] = hold >>> 24 & 255;
					state.check = crc32(state.check, hbuf, 4, 0);
				}
				hold = 0;
				bits = 0;
				state.mode = OS;
			case OS:
				while (bits < 16) {
					if (have === 0) break inf_leave;
					have--;
					hold += input[next++] << bits;
					bits += 8;
				}
				if (state.head) {
					state.head.xflags = hold & 255;
					state.head.os = hold >> 8;
				}
				if (state.flags & 512) {
					hbuf[0] = hold & 255;
					hbuf[1] = hold >>> 8 & 255;
					state.check = crc32(state.check, hbuf, 2, 0);
				}
				hold = 0;
				bits = 0;
				state.mode = EXLEN;
			case EXLEN:
				if (state.flags & 1024) {
					while (bits < 16) {
						if (have === 0) break inf_leave;
						have--;
						hold += input[next++] << bits;
						bits += 8;
					}
					state.length = hold;
					if (state.head) state.head.extra_len = hold;
					if (state.flags & 512) {
						hbuf[0] = hold & 255;
						hbuf[1] = hold >>> 8 & 255;
						state.check = crc32(state.check, hbuf, 2, 0);
					}
					hold = 0;
					bits = 0;
				} else if (state.head) state.head.extra = null;
				state.mode = EXTRA;
			case EXTRA:
				if (state.flags & 1024) {
					copy = state.length;
					if (copy > have) copy = have;
					if (copy) {
						if (state.head) {
							len = state.head.extra_len - state.length;
							if (!state.head.extra) state.head.extra = new Array(state.head.extra_len);
							utils.arraySet(state.head.extra, input, next, copy, len);
						}
						if (state.flags & 512) state.check = crc32(state.check, input, copy, next);
						have -= copy;
						next += copy;
						state.length -= copy;
					}
					if (state.length) break inf_leave;
				}
				state.length = 0;
				state.mode = NAME;
			case NAME:
				if (state.flags & 2048) {
					if (have === 0) break inf_leave;
					copy = 0;
					do {
						len = input[next + copy++];
						if (state.head && len && state.length < 65536) state.head.name += String.fromCharCode(len);
					} while (len && copy < have);
					if (state.flags & 512) state.check = crc32(state.check, input, copy, next);
					have -= copy;
					next += copy;
					if (len) break inf_leave;
				} else if (state.head) state.head.name = null;
				state.length = 0;
				state.mode = COMMENT;
			case COMMENT:
				if (state.flags & 4096) {
					if (have === 0) break inf_leave;
					copy = 0;
					do {
						len = input[next + copy++];
						if (state.head && len && state.length < 65536) state.head.comment += String.fromCharCode(len);
					} while (len && copy < have);
					if (state.flags & 512) state.check = crc32(state.check, input, copy, next);
					have -= copy;
					next += copy;
					if (len) break inf_leave;
				} else if (state.head) state.head.comment = null;
				state.mode = HCRC;
			case HCRC:
				if (state.flags & 512) {
					while (bits < 16) {
						if (have === 0) break inf_leave;
						have--;
						hold += input[next++] << bits;
						bits += 8;
					}
					if (hold !== (state.check & 65535)) {
						strm.msg = "header crc mismatch";
						state.mode = BAD;
						break;
					}
					hold = 0;
					bits = 0;
				}
				if (state.head) {
					state.head.hcrc = state.flags >> 9 & 1;
					state.head.done = true;
				}
				strm.adler = state.check = 0;
				state.mode = TYPE;
				break;
			case DICTID:
				while (bits < 32) {
					if (have === 0) break inf_leave;
					have--;
					hold += input[next++] << bits;
					bits += 8;
				}
				strm.adler = state.check = zswap32(hold);
				hold = 0;
				bits = 0;
				state.mode = DICT;
			case DICT:
				if (state.havedict === 0) {
					strm.next_out = put;
					strm.avail_out = left;
					strm.next_in = next;
					strm.avail_in = have;
					state.hold = hold;
					state.bits = bits;
					return Z_NEED_DICT;
				}
				strm.adler = state.check = 1;
				state.mode = TYPE;
			case TYPE: if (flush === Z_BLOCK || flush === Z_TREES) break inf_leave;
			case TYPEDO:
				if (state.last) {
					hold >>>= bits & 7;
					bits -= bits & 7;
					state.mode = CHECK;
					break;
				}
				while (bits < 3) {
					if (have === 0) break inf_leave;
					have--;
					hold += input[next++] << bits;
					bits += 8;
				}
				state.last = hold & 1;
				hold >>>= 1;
				bits -= 1;
				switch (hold & 3) {
					case 0:
						state.mode = STORED;
						break;
					case 1:
						fixedtables(state);
						state.mode = LEN_;
						if (flush === Z_TREES) {
							hold >>>= 2;
							bits -= 2;
							break inf_leave;
						}
						break;
					case 2:
						state.mode = TABLE;
						break;
					case 3:
						strm.msg = "invalid block type";
						state.mode = BAD;
				}
				hold >>>= 2;
				bits -= 2;
				break;
			case STORED:
				hold >>>= bits & 7;
				bits -= bits & 7;
				while (bits < 32) {
					if (have === 0) break inf_leave;
					have--;
					hold += input[next++] << bits;
					bits += 8;
				}
				if ((hold & 65535) !== (hold >>> 16 ^ 65535)) {
					strm.msg = "invalid stored block lengths";
					state.mode = BAD;
					break;
				}
				state.length = hold & 65535;
				hold = 0;
				bits = 0;
				state.mode = COPY_;
				if (flush === Z_TREES) break inf_leave;
			case COPY_: state.mode = COPY;
			case COPY:
				copy = state.length;
				if (copy) {
					if (copy > have) copy = have;
					if (copy > left) copy = left;
					if (copy === 0) break inf_leave;
					utils.arraySet(output, input, next, copy, put);
					have -= copy;
					next += copy;
					left -= copy;
					put += copy;
					state.length -= copy;
					break;
				}
				state.mode = TYPE;
				break;
			case TABLE:
				while (bits < 14) {
					if (have === 0) break inf_leave;
					have--;
					hold += input[next++] << bits;
					bits += 8;
				}
				state.nlen = (hold & 31) + 257;
				hold >>>= 5;
				bits -= 5;
				state.ndist = (hold & 31) + 1;
				hold >>>= 5;
				bits -= 5;
				state.ncode = (hold & 15) + 4;
				hold >>>= 4;
				bits -= 4;
				if (state.nlen > 286 || state.ndist > 30) {
					strm.msg = "too many length or distance symbols";
					state.mode = BAD;
					break;
				}
				state.have = 0;
				state.mode = LENLENS;
			case LENLENS:
				while (state.have < state.ncode) {
					while (bits < 3) {
						if (have === 0) break inf_leave;
						have--;
						hold += input[next++] << bits;
						bits += 8;
					}
					state.lens[order[state.have++]] = hold & 7;
					hold >>>= 3;
					bits -= 3;
				}
				while (state.have < 19) state.lens[order[state.have++]] = 0;
				state.lencode = state.lendyn;
				state.lenbits = 7;
				opts = { bits: state.lenbits };
				ret = inflate_table(CODES, state.lens, 0, 19, state.lencode, 0, state.work, opts);
				state.lenbits = opts.bits;
				if (ret) {
					strm.msg = "invalid code lengths set";
					state.mode = BAD;
					break;
				}
				state.have = 0;
				state.mode = CODELENS;
			case CODELENS:
				while (state.have < state.nlen + state.ndist) {
					for (;;) {
						here = state.lencode[hold & (1 << state.lenbits) - 1];
						here_bits = here >>> 24;
						here_op = here >>> 16 & 255;
						here_val = here & 65535;
						if (here_bits <= bits) break;
						if (have === 0) break inf_leave;
						have--;
						hold += input[next++] << bits;
						bits += 8;
					}
					if (here_val < 16) {
						hold >>>= here_bits;
						bits -= here_bits;
						state.lens[state.have++] = here_val;
					} else {
						if (here_val === 16) {
							n = here_bits + 2;
							while (bits < n) {
								if (have === 0) break inf_leave;
								have--;
								hold += input[next++] << bits;
								bits += 8;
							}
							hold >>>= here_bits;
							bits -= here_bits;
							if (state.have === 0) {
								strm.msg = "invalid bit length repeat";
								state.mode = BAD;
								break;
							}
							len = state.lens[state.have - 1];
							copy = 3 + (hold & 3);
							hold >>>= 2;
							bits -= 2;
						} else if (here_val === 17) {
							n = here_bits + 3;
							while (bits < n) {
								if (have === 0) break inf_leave;
								have--;
								hold += input[next++] << bits;
								bits += 8;
							}
							hold >>>= here_bits;
							bits -= here_bits;
							len = 0;
							copy = 3 + (hold & 7);
							hold >>>= 3;
							bits -= 3;
						} else {
							n = here_bits + 7;
							while (bits < n) {
								if (have === 0) break inf_leave;
								have--;
								hold += input[next++] << bits;
								bits += 8;
							}
							hold >>>= here_bits;
							bits -= here_bits;
							len = 0;
							copy = 11 + (hold & 127);
							hold >>>= 7;
							bits -= 7;
						}
						if (state.have + copy > state.nlen + state.ndist) {
							strm.msg = "invalid bit length repeat";
							state.mode = BAD;
							break;
						}
						while (copy--) state.lens[state.have++] = len;
					}
				}
				if (state.mode === BAD) break;
				if (state.lens[256] === 0) {
					strm.msg = "invalid code -- missing end-of-block";
					state.mode = BAD;
					break;
				}
				state.lenbits = 9;
				opts = { bits: state.lenbits };
				ret = inflate_table(LENS, state.lens, 0, state.nlen, state.lencode, 0, state.work, opts);
				state.lenbits = opts.bits;
				if (ret) {
					strm.msg = "invalid literal/lengths set";
					state.mode = BAD;
					break;
				}
				state.distbits = 6;
				state.distcode = state.distdyn;
				opts = { bits: state.distbits };
				ret = inflate_table(DISTS, state.lens, state.nlen, state.ndist, state.distcode, 0, state.work, opts);
				state.distbits = opts.bits;
				if (ret) {
					strm.msg = "invalid distances set";
					state.mode = BAD;
					break;
				}
				state.mode = LEN_;
				if (flush === Z_TREES) break inf_leave;
			case LEN_: state.mode = LEN;
			case LEN:
				if (have >= 6 && left >= 258) {
					strm.next_out = put;
					strm.avail_out = left;
					strm.next_in = next;
					strm.avail_in = have;
					state.hold = hold;
					state.bits = bits;
					inflate_fast(strm, _out);
					put = strm.next_out;
					output = strm.output;
					left = strm.avail_out;
					next = strm.next_in;
					input = strm.input;
					have = strm.avail_in;
					hold = state.hold;
					bits = state.bits;
					if (state.mode === TYPE) state.back = -1;
					break;
				}
				state.back = 0;
				for (;;) {
					here = state.lencode[hold & (1 << state.lenbits) - 1];
					here_bits = here >>> 24;
					here_op = here >>> 16 & 255;
					here_val = here & 65535;
					if (here_bits <= bits) break;
					if (have === 0) break inf_leave;
					have--;
					hold += input[next++] << bits;
					bits += 8;
				}
				if (here_op && (here_op & 240) === 0) {
					last_bits = here_bits;
					last_op = here_op;
					last_val = here_val;
					for (;;) {
						here = state.lencode[last_val + ((hold & (1 << last_bits + last_op) - 1) >> last_bits)];
						here_bits = here >>> 24;
						here_op = here >>> 16 & 255;
						here_val = here & 65535;
						if (last_bits + here_bits <= bits) break;
						if (have === 0) break inf_leave;
						have--;
						hold += input[next++] << bits;
						bits += 8;
					}
					hold >>>= last_bits;
					bits -= last_bits;
					state.back += last_bits;
				}
				hold >>>= here_bits;
				bits -= here_bits;
				state.back += here_bits;
				state.length = here_val;
				if (here_op === 0) {
					state.mode = LIT;
					break;
				}
				if (here_op & 32) {
					state.back = -1;
					state.mode = TYPE;
					break;
				}
				if (here_op & 64) {
					strm.msg = "invalid literal/length code";
					state.mode = BAD;
					break;
				}
				state.extra = here_op & 15;
				state.mode = LENEXT;
			case LENEXT:
				if (state.extra) {
					n = state.extra;
					while (bits < n) {
						if (have === 0) break inf_leave;
						have--;
						hold += input[next++] << bits;
						bits += 8;
					}
					state.length += hold & (1 << state.extra) - 1;
					hold >>>= state.extra;
					bits -= state.extra;
					state.back += state.extra;
				}
				state.was = state.length;
				state.mode = DIST;
			case DIST:
				for (;;) {
					here = state.distcode[hold & (1 << state.distbits) - 1];
					here_bits = here >>> 24;
					here_op = here >>> 16 & 255;
					here_val = here & 65535;
					if (here_bits <= bits) break;
					if (have === 0) break inf_leave;
					have--;
					hold += input[next++] << bits;
					bits += 8;
				}
				if ((here_op & 240) === 0) {
					last_bits = here_bits;
					last_op = here_op;
					last_val = here_val;
					for (;;) {
						here = state.distcode[last_val + ((hold & (1 << last_bits + last_op) - 1) >> last_bits)];
						here_bits = here >>> 24;
						here_op = here >>> 16 & 255;
						here_val = here & 65535;
						if (last_bits + here_bits <= bits) break;
						if (have === 0) break inf_leave;
						have--;
						hold += input[next++] << bits;
						bits += 8;
					}
					hold >>>= last_bits;
					bits -= last_bits;
					state.back += last_bits;
				}
				hold >>>= here_bits;
				bits -= here_bits;
				state.back += here_bits;
				if (here_op & 64) {
					strm.msg = "invalid distance code";
					state.mode = BAD;
					break;
				}
				state.offset = here_val;
				state.extra = here_op & 15;
				state.mode = DISTEXT;
			case DISTEXT:
				if (state.extra) {
					n = state.extra;
					while (bits < n) {
						if (have === 0) break inf_leave;
						have--;
						hold += input[next++] << bits;
						bits += 8;
					}
					state.offset += hold & (1 << state.extra) - 1;
					hold >>>= state.extra;
					bits -= state.extra;
					state.back += state.extra;
				}
				if (state.offset > state.dmax) {
					strm.msg = "invalid distance too far back";
					state.mode = BAD;
					break;
				}
				state.mode = MATCH;
			case MATCH:
				if (left === 0) break inf_leave;
				copy = _out - left;
				if (state.offset > copy) {
					copy = state.offset - copy;
					if (copy > state.whave) {
						if (state.sane) {
							strm.msg = "invalid distance too far back";
							state.mode = BAD;
							break;
						}
					}
					if (copy > state.wnext) {
						copy -= state.wnext;
						from = state.wsize - copy;
					} else from = state.wnext - copy;
					if (copy > state.length) copy = state.length;
					from_source = state.window;
				} else {
					from_source = output;
					from = put - state.offset;
					copy = state.length;
				}
				if (copy > left) copy = left;
				left -= copy;
				state.length -= copy;
				do
					output[put++] = from_source[from++];
				while (--copy);
				if (state.length === 0) state.mode = LEN;
				break;
			case LIT:
				if (left === 0) break inf_leave;
				output[put++] = state.length;
				left--;
				state.mode = LEN;
				break;
			case CHECK:
				if (state.wrap) {
					while (bits < 32) {
						if (have === 0) break inf_leave;
						have--;
						hold |= input[next++] << bits;
						bits += 8;
					}
					_out -= left;
					strm.total_out += _out;
					state.total += _out;
					if (_out) strm.adler = state.check = state.flags ? crc32(state.check, output, _out, put - _out) : adler32(state.check, output, _out, put - _out);
					_out = left;
					if ((state.flags ? hold : zswap32(hold)) !== state.check) {
						strm.msg = "incorrect data check";
						state.mode = BAD;
						break;
					}
					hold = 0;
					bits = 0;
				}
				state.mode = LENGTH;
			case LENGTH:
				if (state.wrap && state.flags) {
					while (bits < 32) {
						if (have === 0) break inf_leave;
						have--;
						hold += input[next++] << bits;
						bits += 8;
					}
					if (hold !== (state.total & 4294967295)) {
						strm.msg = "incorrect length check";
						state.mode = BAD;
						break;
					}
					hold = 0;
					bits = 0;
				}
				state.mode = DONE;
			case DONE:
				ret = Z_STREAM_END;
				break inf_leave;
			case BAD:
				ret = Z_DATA_ERROR;
				break inf_leave;
			case MEM: return Z_MEM_ERROR;
			case SYNC:
			default: return Z_STREAM_ERROR;
		}
		strm.next_out = put;
		strm.avail_out = left;
		strm.next_in = next;
		strm.avail_in = have;
		state.hold = hold;
		state.bits = bits;
		if (state.wsize || _out !== strm.avail_out && state.mode < BAD && (state.mode < CHECK || flush !== Z_FINISH)) {
			if (updatewindow(strm, strm.output, strm.next_out, _out - strm.avail_out)) {
				state.mode = MEM;
				return Z_MEM_ERROR;
			}
		}
		_in -= strm.avail_in;
		_out -= strm.avail_out;
		strm.total_in += _in;
		strm.total_out += _out;
		state.total += _out;
		if (state.wrap && _out) strm.adler = state.check = state.flags ? crc32(state.check, output, _out, strm.next_out - _out) : adler32(state.check, output, _out, strm.next_out - _out);
		strm.data_type = state.bits + (state.last ? 64 : 0) + (state.mode === TYPE ? 128 : 0) + (state.mode === LEN_ || state.mode === COPY_ ? 256 : 0);
		if ((_in === 0 && _out === 0 || flush === Z_FINISH) && ret === Z_OK) ret = Z_BUF_ERROR;
		return ret;
	}
	function inflateEnd(strm) {
		if (!strm || !strm.state) return Z_STREAM_ERROR;
		var state = strm.state;
		if (state.window) state.window = null;
		strm.state = null;
		return Z_OK;
	}
	function inflateGetHeader(strm, head) {
		var state;
		if (!strm || !strm.state) return Z_STREAM_ERROR;
		state = strm.state;
		if ((state.wrap & 2) === 0) return Z_STREAM_ERROR;
		state.head = head;
		head.done = false;
		return Z_OK;
	}
	function inflateSetDictionary(strm, dictionary) {
		var dictLength = dictionary.length;
		var state;
		var dictid;
		var ret;
		if (!strm || !strm.state) return Z_STREAM_ERROR;
		state = strm.state;
		if (state.wrap !== 0 && state.mode !== DICT) return Z_STREAM_ERROR;
		if (state.mode === DICT) {
			dictid = 1;
			dictid = adler32(dictid, dictionary, dictLength, 0);
			if (dictid !== state.check) return Z_DATA_ERROR;
		}
		ret = updatewindow(strm, dictionary, dictLength, dictLength);
		if (ret) {
			state.mode = MEM;
			return Z_MEM_ERROR;
		}
		state.havedict = 1;
		return Z_OK;
	}
	exports.inflateReset = inflateReset;
	exports.inflateReset2 = inflateReset2;
	exports.inflateResetKeep = inflateResetKeep;
	exports.inflateInit = inflateInit;
	exports.inflateInit2 = inflateInit2;
	exports.inflate = inflate;
	exports.inflateEnd = inflateEnd;
	exports.inflateGetHeader = inflateGetHeader;
	exports.inflateSetDictionary = inflateSetDictionary;
	exports.inflateInfo = "pako inflate (from Nodeca project)";
}));
// node_modules/pako/lib/zlib/constants.js
var require_constants = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = {
		Z_NO_FLUSH: 0,
		Z_PARTIAL_FLUSH: 1,
		Z_SYNC_FLUSH: 2,
		Z_FULL_FLUSH: 3,
		Z_FINISH: 4,
		Z_BLOCK: 5,
		Z_TREES: 6,
		Z_OK: 0,
		Z_STREAM_END: 1,
		Z_NEED_DICT: 2,
		Z_ERRNO: -1,
		Z_STREAM_ERROR: -2,
		Z_DATA_ERROR: -3,
		Z_BUF_ERROR: -5,
		Z_NO_COMPRESSION: 0,
		Z_BEST_SPEED: 1,
		Z_BEST_COMPRESSION: 9,
		Z_DEFAULT_COMPRESSION: -1,
		Z_FILTERED: 1,
		Z_HUFFMAN_ONLY: 2,
		Z_RLE: 3,
		Z_FIXED: 4,
		Z_DEFAULT_STRATEGY: 0,
		Z_BINARY: 0,
		Z_TEXT: 1,
		Z_UNKNOWN: 2,
		Z_DEFLATED: 8
	};
}));
// node_modules/pako/lib/zlib/gzheader.js
var require_gzheader = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	function GZheader() {
		this.text = 0;
		this.time = 0;
		this.xflags = 0;
		this.os = 0;
		this.extra = null;
		this.extra_len = 0;
		this.name = "";
		this.comment = "";
		this.hcrc = 0;
		this.done = false;
	}
	module.exports = GZheader;
}));
// node_modules/pako/lib/inflate.js
var require_inflate = /* @__PURE__ */ __commonJSMin(((exports) => {
	var zlib_inflate = require_inflate$1();
	var utils = require_common();
	var strings = require_strings();
	var c = require_constants();
	var msg = require_messages();
	var ZStream = require_zstream();
	var GZheader = require_gzheader();
	var toString = Object.prototype.toString;
	/**
	* class Inflate
	*
	* Generic JS-style wrapper for zlib calls. If you don't need
	* streaming behaviour - use more simple functions: [[inflate]]
	* and [[inflateRaw]].
	**/
	/**
	* Inflate.result -> Uint8Array|Array|String
	*
	* Uncompressed result, generated by default [[Inflate#onData]]
	* and [[Inflate#onEnd]] handlers. Filled after you push last chunk
	* (call [[Inflate#push]] with `Z_FINISH` / `true` param) or if you
	* push a chunk with explicit flush (call [[Inflate#push]] with
	* `Z_SYNC_FLUSH` param).
	**/
	/**
	* Inflate.err -> Number
	*
	* Error code after inflate finished. 0 (Z_OK) on success.
	* Should be checked if broken data possible.
	**/
	/**
	* Inflate.msg -> String
	*
	* Error message, if [[Inflate.err]] != 0
	**/
	/**
	* new Inflate(options)
	* - options (Object): zlib inflate options.
	*
	* Creates new inflator instance with specified params. Throws exception
	* on bad params. Supported options:
	*
	* - `windowBits`
	* - `dictionary`
	*
	* [http://zlib.net/manual.html#Advanced](http://zlib.net/manual.html#Advanced)
	* for more information on these.
	*
	* Additional options, for internal needs:
	*
	* - `chunkSize` - size of generated data chunks (16K by default)
	* - `raw` (Boolean) - do raw inflate
	* - `to` (String) - if equal to 'string', then result will be converted
	*   from utf8 to utf16 (javascript) string. When string output requested,
	*   chunk length can differ from `chunkSize`, depending on content.
	*
	* By default, when no options set, autodetect deflate/gzip data format via
	* wrapper header.
	*
	* ##### Example:
	*
	* ```javascript
	* var pako = require('pako')
	*   , chunk1 = Uint8Array([1,2,3,4,5,6,7,8,9])
	*   , chunk2 = Uint8Array([10,11,12,13,14,15,16,17,18,19]);
	*
	* var inflate = new pako.Inflate({ level: 3});
	*
	* inflate.push(chunk1, false);
	* inflate.push(chunk2, true);  // true -> last chunk
	*
	* if (inflate.err) { throw new Error(inflate.err); }
	*
	* console.log(inflate.result);
	* ```
	**/
	function Inflate(options) {
		if (!(this instanceof Inflate)) return new Inflate(options);
		this.options = utils.assign({
			chunkSize: 16384,
			windowBits: 0,
			to: ""
		}, options || {});
		var opt = this.options;
		if (opt.raw && opt.windowBits >= 0 && opt.windowBits < 16) {
			opt.windowBits = -opt.windowBits;
			if (opt.windowBits === 0) opt.windowBits = -15;
		}
		if (opt.windowBits >= 0 && opt.windowBits < 16 && !(options && options.windowBits)) opt.windowBits += 32;
		if (opt.windowBits > 15 && opt.windowBits < 48) {
			if ((opt.windowBits & 15) === 0) opt.windowBits |= 15;
		}
		this.err = 0;
		this.msg = "";
		this.ended = false;
		this.chunks = [];
		this.strm = new ZStream();
		this.strm.avail_out = 0;
		var status = zlib_inflate.inflateInit2(this.strm, opt.windowBits);
		if (status !== c.Z_OK) throw new Error(msg[status]);
		this.header = new GZheader();
		zlib_inflate.inflateGetHeader(this.strm, this.header);
		if (opt.dictionary) {
			if (typeof opt.dictionary === "string") opt.dictionary = strings.string2buf(opt.dictionary);
			else if (toString.call(opt.dictionary) === "[object ArrayBuffer]") opt.dictionary = new Uint8Array(opt.dictionary);
			if (opt.raw) {
				status = zlib_inflate.inflateSetDictionary(this.strm, opt.dictionary);
				if (status !== c.Z_OK) throw new Error(msg[status]);
			}
		}
	}
	/**
	* Inflate#push(data[, mode]) -> Boolean
	* - data (Uint8Array|Array|ArrayBuffer|String): input data
	* - mode (Number|Boolean): 0..6 for corresponding Z_NO_FLUSH..Z_TREE modes.
	*   See constants. Skipped or `false` means Z_NO_FLUSH, `true` means Z_FINISH.
	*
	* Sends input data to inflate pipe, generating [[Inflate#onData]] calls with
	* new output chunks. Returns `true` on success. The last data block must have
	* mode Z_FINISH (or `true`). That will flush internal pending buffers and call
	* [[Inflate#onEnd]]. For interim explicit flushes (without ending the stream) you
	* can use mode Z_SYNC_FLUSH, keeping the decompression context.
	*
	* On fail call [[Inflate#onEnd]] with error code and return false.
	*
	* We strongly recommend to use `Uint8Array` on input for best speed (output
	* format is detected automatically). Also, don't skip last param and always
	* use the same type in your code (boolean or number). That will improve JS speed.
	*
	* For regular `Array`-s make sure all elements are [0..255].
	*
	* ##### Example
	*
	* ```javascript
	* push(chunk, false); // push one of data chunks
	* ...
	* push(chunk, true);  // push last chunk
	* ```
	**/
	Inflate.prototype.push = function(data, mode) {
		var strm = this.strm;
		var chunkSize = this.options.chunkSize;
		var dictionary = this.options.dictionary;
		var status, _mode;
		var next_out_utf8, tail, utf8str;
		var allowBufError = false;
		if (this.ended) return false;
		_mode = mode === ~~mode ? mode : mode === true ? c.Z_FINISH : c.Z_NO_FLUSH;
		if (typeof data === "string") strm.input = strings.binstring2buf(data);
		else if (toString.call(data) === "[object ArrayBuffer]") strm.input = new Uint8Array(data);
		else strm.input = data;
		strm.next_in = 0;
		strm.avail_in = strm.input.length;
		do {
			if (strm.avail_out === 0) {
				strm.output = new utils.Buf8(chunkSize);
				strm.next_out = 0;
				strm.avail_out = chunkSize;
			}
			status = zlib_inflate.inflate(strm, c.Z_NO_FLUSH);
			if (status === c.Z_NEED_DICT && dictionary) status = zlib_inflate.inflateSetDictionary(this.strm, dictionary);
			if (status === c.Z_BUF_ERROR && allowBufError === true) {
				status = c.Z_OK;
				allowBufError = false;
			}
			if (status !== c.Z_STREAM_END && status !== c.Z_OK) {
				this.onEnd(status);
				this.ended = true;
				return false;
			}
			if (strm.next_out) {
				if (strm.avail_out === 0 || status === c.Z_STREAM_END || strm.avail_in === 0 && (_mode === c.Z_FINISH || _mode === c.Z_SYNC_FLUSH)) {
					if (this.options.to === "string") {
						next_out_utf8 = strings.utf8border(strm.output, strm.next_out);
						tail = strm.next_out - next_out_utf8;
						utf8str = strings.buf2string(strm.output, next_out_utf8);
						strm.next_out = tail;
						strm.avail_out = chunkSize - tail;
						if (tail) utils.arraySet(strm.output, strm.output, next_out_utf8, tail, 0);
						this.onData(utf8str);
					} else this.onData(utils.shrinkBuf(strm.output, strm.next_out));
				}
			}
			if (strm.avail_in === 0 && strm.avail_out === 0) allowBufError = true;
		} while ((strm.avail_in > 0 || strm.avail_out === 0) && status !== c.Z_STREAM_END);
		if (status === c.Z_STREAM_END) _mode = c.Z_FINISH;
		if (_mode === c.Z_FINISH) {
			status = zlib_inflate.inflateEnd(this.strm);
			this.onEnd(status);
			this.ended = true;
			return status === c.Z_OK;
		}
		if (_mode === c.Z_SYNC_FLUSH) {
			this.onEnd(c.Z_OK);
			strm.avail_out = 0;
			return true;
		}
		return true;
	};
	/**
	* Inflate#onData(chunk) -> Void
	* - chunk (Uint8Array|Array|String): output data. Type of array depends
	*   on js engine support. When string output requested, each chunk
	*   will be string.
	*
	* By default, stores data blocks in `chunks[]` property and glue
	* those in `onEnd`. Override this handler, if you need another behaviour.
	**/
	Inflate.prototype.onData = function(chunk) {
		this.chunks.push(chunk);
	};
	/**
	* Inflate#onEnd(status) -> Void
	* - status (Number): inflate status. 0 (Z_OK) on success,
	*   other if not.
	*
	* Called either after you tell inflate that the input stream is
	* complete (Z_FINISH) or should be flushed (Z_SYNC_FLUSH)
	* or if an error happened. By default - join collected chunks,
	* free memory and fill `results` / `err` properties.
	**/
	Inflate.prototype.onEnd = function(status) {
		if (status === c.Z_OK) {
			if (this.options.to === "string") this.result = this.chunks.join("");
			else this.result = utils.flattenChunks(this.chunks);
		}
		this.chunks = [];
		this.err = status;
		this.msg = this.strm.msg;
	};
	/**
	* inflate(data[, options]) -> Uint8Array|Array|String
	* - data (Uint8Array|Array|String): input data to decompress.
	* - options (Object): zlib inflate options.
	*
	* Decompress `data` with inflate/ungzip and `options`. Autodetect
	* format via wrapper header by default. That's why we don't provide
	* separate `ungzip` method.
	*
	* Supported options are:
	*
	* - windowBits
	*
	* [http://zlib.net/manual.html#Advanced](http://zlib.net/manual.html#Advanced)
	* for more information.
	*
	* Sugar (options):
	*
	* - `raw` (Boolean) - say that we work with raw stream, if you don't wish to specify
	*   negative windowBits implicitly.
	* - `to` (String) - if equal to 'string', then result will be converted
	*   from utf8 to utf16 (javascript) string. When string output requested,
	*   chunk length can differ from `chunkSize`, depending on content.
	*
	*
	* ##### Example:
	*
	* ```javascript
	* var pako = require('pako')
	*   , input = pako.deflate([1,2,3,4,5,6,7,8,9])
	*   , output;
	*
	* try {
	*   output = pako.inflate(input);
	* } catch (err)
	*   console.log(err);
	* }
	* ```
	**/
	function inflate(input, options) {
		var inflator = new Inflate(options);
		inflator.push(input, true);
		if (inflator.err) throw inflator.msg || msg[inflator.err];
		return inflator.result;
	}
	/**
	* inflateRaw(data[, options]) -> Uint8Array|Array|String
	* - data (Uint8Array|Array|String): input data to decompress.
	* - options (Object): zlib inflate options.
	*
	* The same as [[inflate]], but creates raw data, without wrapper
	* (header and adler32 crc).
	**/
	function inflateRaw(input, options) {
		options = options || {};
		options.raw = true;
		return inflate(input, options);
	}
	/**
	* ungzip(data[, options]) -> Uint8Array|Array|String
	* - data (Uint8Array|Array|String): input data to decompress.
	* - options (Object): zlib inflate options.
	*
	* Just shortcut to [[inflate]], because it autodetects format
	* by header.content. Done for convenience.
	**/
	exports.Inflate = Inflate;
	exports.inflate = inflate;
	exports.inflateRaw = inflateRaw;
	exports.ungzip = inflate;
}));
// node_modules/pako/index.js
var require_pako = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var assign = require_common().assign;
	var deflate = require_deflate();
	var inflate = require_inflate();
	var constants = require_constants();
	var pako = {};
	assign(pako, deflate, inflate, constants);
	module.exports = pako;
}));
// node_modules/jszip/lib/flate.js
var require_flate = /* @__PURE__ */ __commonJSMin(((exports) => {
	var USE_TYPEDARRAY = typeof Uint8Array !== "undefined" && typeof Uint16Array !== "undefined" && typeof Uint32Array !== "undefined";
	var pako = require_pako();
	var utils = require_utils();
	var GenericWorker = require_GenericWorker();
	var ARRAY_TYPE = USE_TYPEDARRAY ? "uint8array" : "array";
	exports.magic = "\b\0";
	/**
	* Create a worker that uses pako to inflate/deflate.
	* @constructor
	* @param {String} action the name of the pako function to call : either "Deflate" or "Inflate".
	* @param {Object} options the options to use when (de)compressing.
	*/
	function FlateWorker(action, options) {
		GenericWorker.call(this, "FlateWorker/" + action);
		this._pako = null;
		this._pakoAction = action;
		this._pakoOptions = options;
		this.meta = {};
	}
	utils.inherits(FlateWorker, GenericWorker);
	/**
	* @see GenericWorker.processChunk
	*/
	FlateWorker.prototype.processChunk = function(chunk) {
		this.meta = chunk.meta;
		if (this._pako === null) this._createPako();
		this._pako.push(utils.transformTo(ARRAY_TYPE, chunk.data), false);
	};
	/**
	* @see GenericWorker.flush
	*/
	FlateWorker.prototype.flush = function() {
		GenericWorker.prototype.flush.call(this);
		if (this._pako === null) this._createPako();
		this._pako.push([], true);
	};
	/**
	* @see GenericWorker.cleanUp
	*/
	FlateWorker.prototype.cleanUp = function() {
		GenericWorker.prototype.cleanUp.call(this);
		this._pako = null;
	};
	/**
	* Create the _pako object.
	* TODO: lazy-loading this object isn't the best solution but it's the
	* quickest. The best solution is to lazy-load the worker list. See also the
	* issue #446.
	*/
	FlateWorker.prototype._createPako = function() {
		this._pako = new pako[this._pakoAction]({
			raw: true,
			level: this._pakoOptions.level || -1
		});
		var self = this;
		this._pako.onData = function(data) {
			self.push({
				data,
				meta: self.meta
			});
		};
	};
	exports.compressWorker = function(compressionOptions) {
		return new FlateWorker("Deflate", compressionOptions);
	};
	exports.uncompressWorker = function() {
		return new FlateWorker("Inflate", {});
	};
}));
// node_modules/jszip/lib/compressions.js
var require_compressions = /* @__PURE__ */ __commonJSMin(((exports) => {
	var GenericWorker = require_GenericWorker();
	exports.STORE = {
		magic: "\0\0",
		compressWorker: function() {
			return new GenericWorker("STORE compression");
		},
		uncompressWorker: function() {
			return new GenericWorker("STORE decompression");
		}
	};
	exports.DEFLATE = require_flate();
}));
// node_modules/jszip/lib/signature.js
var require_signature = /* @__PURE__ */ __commonJSMin(((exports) => {
	exports.LOCAL_FILE_HEADER = "PK";
	exports.CENTRAL_FILE_HEADER = "PK";
	exports.CENTRAL_DIRECTORY_END = "PK";
	exports.ZIP64_CENTRAL_DIRECTORY_LOCATOR = "PK\x07";
	exports.ZIP64_CENTRAL_DIRECTORY_END = "PK";
	exports.DATA_DESCRIPTOR = "PK\x07\b";
}));
// node_modules/jszip/lib/generate/ZipFileWorker.js
var require_ZipFileWorker = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var utils = require_utils();
	var GenericWorker = require_GenericWorker();
	var utf8 = require_utf8();
	var crc32 = require_crc32$1();
	var signature = require_signature();
	/**
	* Transform an integer into a string in hexadecimal.
	* @private
	* @param {number} dec the number to convert.
	* @param {number} bytes the number of bytes to generate.
	* @returns {string} the result.
	*/
	var decToHex = function(dec, bytes) {
		var hex = "", i = 0;
		for (; i < bytes; i++) {
			hex += String.fromCharCode(dec & 255);
			dec = dec >>> 8;
		}
		return hex;
	};
	/**
	* Generate the UNIX part of the external file attributes.
	* @param {Object} unixPermissions the unix permissions or null.
	* @param {Boolean} isDir true if the entry is a directory, false otherwise.
	* @return {Number} a 32 bit integer.
	*
	* adapted from http://unix.stackexchange.com/questions/14705/the-zip-formats-external-file-attribute :
	*
	* TTTTsstrwxrwxrwx0000000000ADVSHR
	* ^^^^____________________________ file type, see zipinfo.c (UNX_*)
	*     ^^^_________________________ setuid, setgid, sticky
	*        ^^^^^^^^^________________ permissions
	*                 ^^^^^^^^^^______ not used ?
	*                           ^^^^^^ DOS attribute bits : Archive, Directory, Volume label, System file, Hidden, Read only
	*/
	var generateUnixExternalFileAttr = function(unixPermissions, isDir) {
		var result = unixPermissions;
		if (!unixPermissions) result = isDir ? 16893 : 33204;
		return (result & 65535) << 16;
	};
	/**
	* Generate the DOS part of the external file attributes.
	* @param {Object} dosPermissions the dos permissions or null.
	* @param {Boolean} isDir true if the entry is a directory, false otherwise.
	* @return {Number} a 32 bit integer.
	*
	* Bit 0     Read-Only
	* Bit 1     Hidden
	* Bit 2     System
	* Bit 3     Volume Label
	* Bit 4     Directory
	* Bit 5     Archive
	*/
	var generateDosExternalFileAttr = function(dosPermissions) {
		return (dosPermissions || 0) & 63;
	};
	/**
	* Generate the various parts used in the construction of the final zip file.
	* @param {Object} streamInfo the hash with information about the compressed file.
	* @param {Boolean} streamedContent is the content streamed ?
	* @param {Boolean} streamingEnded is the stream finished ?
	* @param {number} offset the current offset from the start of the zip file.
	* @param {String} platform let's pretend we are this platform (change platform dependents fields)
	* @param {Function} encodeFileName the function to encode the file name / comment.
	* @return {Object} the zip parts.
	*/
	var generateZipParts = function(streamInfo, streamedContent, streamingEnded, offset, platform, encodeFileName) {
		var file = streamInfo["file"], compression = streamInfo["compression"], useCustomEncoding = encodeFileName !== utf8.utf8encode, encodedFileName = utils.transformTo("string", encodeFileName(file.name)), utfEncodedFileName = utils.transformTo("string", utf8.utf8encode(file.name)), comment = file.comment, encodedComment = utils.transformTo("string", encodeFileName(comment)), utfEncodedComment = utils.transformTo("string", utf8.utf8encode(comment)), useUTF8ForFileName = utfEncodedFileName.length !== file.name.length, useUTF8ForComment = utfEncodedComment.length !== comment.length, dosTime, dosDate, extraFields = "", unicodePathExtraField = "", unicodeCommentExtraField = "", dir = file.dir, date = file.date;
		var dataInfo = {
			crc32: 0,
			compressedSize: 0,
			uncompressedSize: 0
		};
		if (!streamedContent || streamingEnded) {
			dataInfo.crc32 = streamInfo["crc32"];
			dataInfo.compressedSize = streamInfo["compressedSize"];
			dataInfo.uncompressedSize = streamInfo["uncompressedSize"];
		}
		var bitflag = 0;
		if (streamedContent) bitflag |= 8;
		if (!useCustomEncoding && (useUTF8ForFileName || useUTF8ForComment)) bitflag |= 2048;
		var extFileAttr = 0;
		var versionMadeBy = 0;
		if (dir) extFileAttr |= 16;
		if (platform === "UNIX") {
			versionMadeBy = 798;
			extFileAttr |= generateUnixExternalFileAttr(file.unixPermissions, dir);
		} else {
			versionMadeBy = 20;
			extFileAttr |= generateDosExternalFileAttr(file.dosPermissions, dir);
		}
		dosTime = date.getUTCHours();
		dosTime = dosTime << 6;
		dosTime = dosTime | date.getUTCMinutes();
		dosTime = dosTime << 5;
		dosTime = dosTime | date.getUTCSeconds() / 2;
		dosDate = date.getUTCFullYear() - 1980;
		dosDate = dosDate << 4;
		dosDate = dosDate | date.getUTCMonth() + 1;
		dosDate = dosDate << 5;
		dosDate = dosDate | date.getUTCDate();
		if (useUTF8ForFileName) {
			unicodePathExtraField = decToHex(1, 1) + decToHex(crc32(encodedFileName), 4) + utfEncodedFileName;
			extraFields += "up" + decToHex(unicodePathExtraField.length, 2) + unicodePathExtraField;
		}
		if (useUTF8ForComment) {
			unicodeCommentExtraField = decToHex(1, 1) + decToHex(crc32(encodedComment), 4) + utfEncodedComment;
			extraFields += "uc" + decToHex(unicodeCommentExtraField.length, 2) + unicodeCommentExtraField;
		}
		var header = "";
		header += "\n\0";
		header += decToHex(bitflag, 2);
		header += compression.magic;
		header += decToHex(dosTime, 2);
		header += decToHex(dosDate, 2);
		header += decToHex(dataInfo.crc32, 4);
		header += decToHex(dataInfo.compressedSize, 4);
		header += decToHex(dataInfo.uncompressedSize, 4);
		header += decToHex(encodedFileName.length, 2);
		header += decToHex(extraFields.length, 2);
		return {
			fileRecord: signature.LOCAL_FILE_HEADER + header + encodedFileName + extraFields,
			dirRecord: signature.CENTRAL_FILE_HEADER + decToHex(versionMadeBy, 2) + header + decToHex(encodedComment.length, 2) + "\0\0\0\0" + decToHex(extFileAttr, 4) + decToHex(offset, 4) + encodedFileName + extraFields + encodedComment
		};
	};
	/**
	* Generate the EOCD record.
	* @param {Number} entriesCount the number of entries in the zip file.
	* @param {Number} centralDirLength the length (in bytes) of the central dir.
	* @param {Number} localDirLength the length (in bytes) of the local dir.
	* @param {String} comment the zip file comment as a binary string.
	* @param {Function} encodeFileName the function to encode the comment.
	* @return {String} the EOCD record.
	*/
	var generateCentralDirectoryEnd = function(entriesCount, centralDirLength, localDirLength, comment, encodeFileName) {
		var dirEnd = "";
		var encodedComment = utils.transformTo("string", encodeFileName(comment));
		dirEnd = signature.CENTRAL_DIRECTORY_END + "\0\0\0\0" + decToHex(entriesCount, 2) + decToHex(entriesCount, 2) + decToHex(centralDirLength, 4) + decToHex(localDirLength, 4) + decToHex(encodedComment.length, 2) + encodedComment;
		return dirEnd;
	};
	/**
	* Generate data descriptors for a file entry.
	* @param {Object} streamInfo the hash generated by a worker, containing information
	* on the file entry.
	* @return {String} the data descriptors.
	*/
	var generateDataDescriptors = function(streamInfo) {
		var descriptor = "";
		descriptor = signature.DATA_DESCRIPTOR + decToHex(streamInfo["crc32"], 4) + decToHex(streamInfo["compressedSize"], 4) + decToHex(streamInfo["uncompressedSize"], 4);
		return descriptor;
	};
	/**
	* A worker to concatenate other workers to create a zip file.
	* @param {Boolean} streamFiles `true` to stream the content of the files,
	* `false` to accumulate it.
	* @param {String} comment the comment to use.
	* @param {String} platform the platform to use, "UNIX" or "DOS".
	* @param {Function} encodeFileName the function to encode file names and comments.
	*/
	function ZipFileWorker(streamFiles, comment, platform, encodeFileName) {
		GenericWorker.call(this, "ZipFileWorker");
		this.bytesWritten = 0;
		this.zipComment = comment;
		this.zipPlatform = platform;
		this.encodeFileName = encodeFileName;
		this.streamFiles = streamFiles;
		this.accumulate = false;
		this.contentBuffer = [];
		this.dirRecords = [];
		this.currentSourceOffset = 0;
		this.entriesCount = 0;
		this.currentFile = null;
		this._sources = [];
	}
	utils.inherits(ZipFileWorker, GenericWorker);
	/**
	* @see GenericWorker.push
	*/
	ZipFileWorker.prototype.push = function(chunk) {
		var currentFilePercent = chunk.meta.percent || 0;
		var entriesCount = this.entriesCount;
		var remainingFiles = this._sources.length;
		if (this.accumulate) this.contentBuffer.push(chunk);
		else {
			this.bytesWritten += chunk.data.length;
			GenericWorker.prototype.push.call(this, {
				data: chunk.data,
				meta: {
					currentFile: this.currentFile,
					percent: entriesCount ? (currentFilePercent + 100 * (entriesCount - remainingFiles - 1)) / entriesCount : 100
				}
			});
		}
	};
	/**
	* The worker started a new source (an other worker).
	* @param {Object} streamInfo the streamInfo object from the new source.
	*/
	ZipFileWorker.prototype.openedSource = function(streamInfo) {
		this.currentSourceOffset = this.bytesWritten;
		this.currentFile = streamInfo["file"].name;
		var streamedContent = this.streamFiles && !streamInfo["file"].dir;
		if (streamedContent) {
			var record = generateZipParts(streamInfo, streamedContent, false, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
			this.push({
				data: record.fileRecord,
				meta: { percent: 0 }
			});
		} else this.accumulate = true;
	};
	/**
	* The worker finished a source (an other worker).
	* @param {Object} streamInfo the streamInfo object from the finished source.
	*/
	ZipFileWorker.prototype.closedSource = function(streamInfo) {
		this.accumulate = false;
		var streamedContent = this.streamFiles && !streamInfo["file"].dir;
		var record = generateZipParts(streamInfo, streamedContent, true, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
		this.dirRecords.push(record.dirRecord);
		if (streamedContent) this.push({
			data: generateDataDescriptors(streamInfo),
			meta: { percent: 100 }
		});
		else {
			this.push({
				data: record.fileRecord,
				meta: { percent: 0 }
			});
			while (this.contentBuffer.length) this.push(this.contentBuffer.shift());
		}
		this.currentFile = null;
	};
	/**
	* @see GenericWorker.flush
	*/
	ZipFileWorker.prototype.flush = function() {
		var localDirLength = this.bytesWritten;
		for (var i = 0; i < this.dirRecords.length; i++) this.push({
			data: this.dirRecords[i],
			meta: { percent: 100 }
		});
		var centralDirLength = this.bytesWritten - localDirLength;
		var dirEnd = generateCentralDirectoryEnd(this.dirRecords.length, centralDirLength, localDirLength, this.zipComment, this.encodeFileName);
		this.push({
			data: dirEnd,
			meta: { percent: 100 }
		});
	};
	/**
	* Prepare the next source to be read.
	*/
	ZipFileWorker.prototype.prepareNextSource = function() {
		this.previous = this._sources.shift();
		this.openedSource(this.previous.streamInfo);
		if (this.isPaused) this.previous.pause();
		else this.previous.resume();
	};
	/**
	* @see GenericWorker.registerPrevious
	*/
	ZipFileWorker.prototype.registerPrevious = function(previous) {
		this._sources.push(previous);
		var self = this;
		previous.on("data", function(chunk) {
			self.processChunk(chunk);
		});
		previous.on("end", function() {
			self.closedSource(self.previous.streamInfo);
			if (self._sources.length) self.prepareNextSource();
			else self.end();
		});
		previous.on("error", function(e) {
			self.error(e);
		});
		return this;
	};
	/**
	* @see GenericWorker.resume
	*/
	ZipFileWorker.prototype.resume = function() {
		if (!GenericWorker.prototype.resume.call(this)) return false;
		if (!this.previous && this._sources.length) {
			this.prepareNextSource();
			return true;
		}
		if (!this.previous && !this._sources.length && !this.generatedError) {
			this.end();
			return true;
		}
	};
	/**
	* @see GenericWorker.error
	*/
	ZipFileWorker.prototype.error = function(e) {
		var sources = this._sources;
		if (!GenericWorker.prototype.error.call(this, e)) return false;
		for (var i = 0; i < sources.length; i++) try {
			sources[i].error(e);
		} catch (e) {}
		return true;
	};
	/**
	* @see GenericWorker.lock
	*/
	ZipFileWorker.prototype.lock = function() {
		GenericWorker.prototype.lock.call(this);
		var sources = this._sources;
		for (var i = 0; i < sources.length; i++) sources[i].lock();
	};
	module.exports = ZipFileWorker;
}));
// node_modules/jszip/lib/generate/index.js
var require_generate = /* @__PURE__ */ __commonJSMin(((exports) => {
	var compressions = require_compressions();
	var ZipFileWorker = require_ZipFileWorker();
	/**
	* Find the compression to use.
	* @param {String} fileCompression the compression defined at the file level, if any.
	* @param {String} zipCompression the compression defined at the load() level.
	* @return {Object} the compression object to use.
	*/
	var getCompression = function(fileCompression, zipCompression) {
		var compressionName = fileCompression || zipCompression;
		var compression = compressions[compressionName];
		if (!compression) throw new Error(compressionName + " is not a valid compression method !");
		return compression;
	};
	/**
	* Create a worker to generate a zip file.
	* @param {JSZip} zip the JSZip instance at the right root level.
	* @param {Object} options to generate the zip file.
	* @param {String} comment the comment to use.
	*/
	exports.generateWorker = function(zip, options, comment) {
		var zipFileWorker = new ZipFileWorker(options.streamFiles, comment, options.platform, options.encodeFileName);
		var entriesCount = 0;
		try {
			zip.forEach(function(relativePath, file) {
				entriesCount++;
				var compression = getCompression(file.options.compression, options.compression);
				var compressionOptions = file.options.compressionOptions || options.compressionOptions || {};
				var dir = file.dir, date = file.date;
				file._compressWorker(compression, compressionOptions).withStreamInfo("file", {
					name: relativePath,
					dir,
					date,
					comment: file.comment || "",
					unixPermissions: file.unixPermissions,
					dosPermissions: file.dosPermissions
				}).pipe(zipFileWorker);
			});
			zipFileWorker.entriesCount = entriesCount;
		} catch (e) {
			zipFileWorker.error(e);
		}
		return zipFileWorker;
	};
}));
// node_modules/jszip/lib/nodejs/NodejsStreamInputAdapter.js
var require_NodejsStreamInputAdapter = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var utils = require_utils();
	var GenericWorker = require_GenericWorker();
	/**
	* A worker that use a nodejs stream as source.
	* @constructor
	* @param {String} filename the name of the file entry for this stream.
	* @param {Readable} stream the nodejs stream.
	*/
	function NodejsStreamInputAdapter(filename, stream) {
		GenericWorker.call(this, "Nodejs stream input adapter for " + filename);
		this._upstreamEnded = false;
		this._bindStream(stream);
	}
	utils.inherits(NodejsStreamInputAdapter, GenericWorker);
	/**
	* Prepare the stream and bind the callbacks on it.
	* Do this ASAP on node 0.10 ! A lazy binding doesn't always work.
	* @param {Stream} stream the nodejs stream to use.
	*/
	NodejsStreamInputAdapter.prototype._bindStream = function(stream) {
		var self = this;
		this._stream = stream;
		stream.pause();
		stream.on("data", function(chunk) {
			self.push({
				data: chunk,
				meta: { percent: 0 }
			});
		}).on("error", function(e) {
			if (self.isPaused) this.generatedError = e;
			else self.error(e);
		}).on("end", function() {
			if (self.isPaused) self._upstreamEnded = true;
			else self.end();
		});
	};
	NodejsStreamInputAdapter.prototype.pause = function() {
		if (!GenericWorker.prototype.pause.call(this)) return false;
		this._stream.pause();
		return true;
	};
	NodejsStreamInputAdapter.prototype.resume = function() {
		if (!GenericWorker.prototype.resume.call(this)) return false;
		if (this._upstreamEnded) this.end();
		else this._stream.resume();
		return true;
	};
	module.exports = NodejsStreamInputAdapter;
}));
// node_modules/jszip/lib/object.js
var require_object = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var utf8 = require_utf8();
	var utils = require_utils();
	var GenericWorker = require_GenericWorker();
	var StreamHelper = require_StreamHelper();
	var defaults = require_defaults();
	var CompressedObject = require_compressedObject();
	var ZipObject = require_zipObject();
	var generate = require_generate();
	var nodejsUtils = require_nodejsUtils();
	var NodejsStreamInputAdapter = require_NodejsStreamInputAdapter();
	/**
	* Add a file in the current folder.
	* @private
	* @param {string} name the name of the file
	* @param {String|ArrayBuffer|Uint8Array|Buffer} data the data of the file
	* @param {Object} originalOptions the options of the file
	* @return {Object} the new file.
	*/
	var fileAdd = function(name, data, originalOptions) {
		var dataType = utils.getTypeOf(data), parent;
		var o = utils.extend(originalOptions || {}, defaults);
		o.date = o.date || /* @__PURE__ */ new Date();
		if (o.compression !== null) o.compression = o.compression.toUpperCase();
		if (typeof o.unixPermissions === "string") o.unixPermissions = parseInt(o.unixPermissions, 8);
		if (o.unixPermissions && o.unixPermissions & 16384) o.dir = true;
		if (o.dosPermissions && o.dosPermissions & 16) o.dir = true;
		if (o.dir) name = forceTrailingSlash(name);
		if (o.createFolders && (parent = parentFolder(name))) folderAdd.call(this, parent, true);
		var isUnicodeString = dataType === "string" && o.binary === false && o.base64 === false;
		if (!originalOptions || typeof originalOptions.binary === "undefined") o.binary = !isUnicodeString;
		if (data instanceof CompressedObject && data.uncompressedSize === 0 || o.dir || !data || data.length === 0) {
			o.base64 = false;
			o.binary = true;
			data = "";
			o.compression = "STORE";
			dataType = "string";
		}
		var zipObjectContent = null;
		if (data instanceof CompressedObject || data instanceof GenericWorker) zipObjectContent = data;
		else if (nodejsUtils.isNode && nodejsUtils.isStream(data)) zipObjectContent = new NodejsStreamInputAdapter(name, data);
		else zipObjectContent = utils.prepareContent(name, data, o.binary, o.optimizedBinaryString, o.base64);
		var object = new ZipObject(name, zipObjectContent, o);
		this.files[name] = object;
	};
	/**
	* Find the parent folder of the path.
	* @private
	* @param {string} path the path to use
	* @return {string} the parent folder, or ""
	*/
	var parentFolder = function(path) {
		if (path.slice(-1) === "/") path = path.substring(0, path.length - 1);
		var lastSlash = path.lastIndexOf("/");
		return lastSlash > 0 ? path.substring(0, lastSlash) : "";
	};
	/**
	* Returns the path with a slash at the end.
	* @private
	* @param {String} path the path to check.
	* @return {String} the path with a trailing slash.
	*/
	var forceTrailingSlash = function(path) {
		if (path.slice(-1) !== "/") path += "/";
		return path;
	};
	/**
	* Add a (sub) folder in the current folder.
	* @private
	* @param {string} name the folder's name
	* @param {boolean=} [createFolders] If true, automatically create sub
	*  folders. Defaults to false.
	* @return {Object} the new folder.
	*/
	var folderAdd = function(name, createFolders) {
		createFolders = typeof createFolders !== "undefined" ? createFolders : defaults.createFolders;
		name = forceTrailingSlash(name);
		if (!this.files[name]) fileAdd.call(this, name, null, {
			dir: true,
			createFolders
		});
		return this.files[name];
	};
	/**
	* Cross-window, cross-Node-context regular expression detection
	* @param  {Object}  object Anything
	* @return {Boolean}        true if the object is a regular expression,
	* false otherwise
	*/
	function isRegExp(object) {
		return Object.prototype.toString.call(object) === "[object RegExp]";
	}
	module.exports = {
		/**
		* @see loadAsync
		*/
		load: function() {
			throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
		},
		/**
		* Call a callback function for each entry at this folder level.
		* @param {Function} cb the callback function:
		* function (relativePath, file) {...}
		* It takes 2 arguments : the relative path and the file.
		*/
		forEach: function(cb) {
			var filename, relativePath, file;
			for (filename in this.files) {
				file = this.files[filename];
				relativePath = filename.slice(this.root.length, filename.length);
				if (relativePath && filename.slice(0, this.root.length) === this.root) cb(relativePath, file);
			}
		},
		/**
		* Filter nested files/folders with the specified function.
		* @param {Function} search the predicate to use :
		* function (relativePath, file) {...}
		* It takes 2 arguments : the relative path and the file.
		* @return {Array} An array of matching elements.
		*/
		filter: function(search) {
			var result = [];
			this.forEach(function(relativePath, entry) {
				if (search(relativePath, entry)) result.push(entry);
			});
			return result;
		},
		/**
		* Add a file to the zip file, or search a file.
		* @param   {string|RegExp} name The name of the file to add (if data is defined),
		* the name of the file to find (if no data) or a regex to match files.
		* @param   {String|ArrayBuffer|Uint8Array|Buffer} data  The file data, either raw or base64 encoded
		* @param   {Object} o     File options
		* @return  {JSZip|Object|Array} this JSZip object (when adding a file),
		* a file (when searching by string) or an array of files (when searching by regex).
		*/
		file: function(name, data, o) {
			if (arguments.length === 1) {
				if (isRegExp(name)) {
					var regexp = name;
					return this.filter(function(relativePath, file) {
						return !file.dir && regexp.test(relativePath);
					});
				} else {
					var obj = this.files[this.root + name];
					if (obj && !obj.dir) return obj;
					else return null;
				}
			} else {
				name = this.root + name;
				fileAdd.call(this, name, data, o);
			}
			return this;
		},
		/**
		* Add a directory to the zip file, or search.
		* @param   {String|RegExp} arg The name of the directory to add, or a regex to search folders.
		* @return  {JSZip} an object with the new directory as the root, or an array containing matching folders.
		*/
		folder: function(arg) {
			if (!arg) return this;
			if (isRegExp(arg)) return this.filter(function(relativePath, file) {
				return file.dir && arg.test(relativePath);
			});
			var name = this.root + arg;
			var newFolder = folderAdd.call(this, name);
			var ret = this.clone();
			ret.root = newFolder.name;
			return ret;
		},
		/**
		* Delete a file, or a directory and all sub-files, from the zip
		* @param {string} name the name of the file to delete
		* @return {JSZip} this JSZip object
		*/
		remove: function(name) {
			name = this.root + name;
			var file = this.files[name];
			if (!file) {
				if (name.slice(-1) !== "/") name += "/";
				file = this.files[name];
			}
			if (file && !file.dir) delete this.files[name];
			else {
				var kids = this.filter(function(relativePath, file) {
					return file.name.slice(0, name.length) === name;
				});
				for (var i = 0; i < kids.length; i++) delete this.files[kids[i].name];
			}
			return this;
		},
		/**
		* @deprecated This method has been removed in JSZip 3.0, please check the upgrade guide.
		*/
		generate: function() {
			throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
		},
		/**
		* Generate the complete zip file as an internal stream.
		* @param {Object} options the options to generate the zip file :
		* - compression, "STORE" by default.
		* - type, "base64" by default. Values are : string, base64, uint8array, arraybuffer, blob.
		* @return {StreamHelper} the streamed zip file.
		*/
		generateInternalStream: function(options) {
			var worker, opts = {};
			try {
				opts = utils.extend(options || {}, {
					streamFiles: false,
					compression: "STORE",
					compressionOptions: null,
					type: "",
					platform: "DOS",
					comment: null,
					mimeType: "application/zip",
					encodeFileName: utf8.utf8encode
				});
				opts.type = opts.type.toLowerCase();
				opts.compression = opts.compression.toUpperCase();
				if (opts.type === "binarystring") opts.type = "string";
				if (!opts.type) throw new Error("No output type specified.");
				utils.checkSupport(opts.type);
				if (opts.platform === "darwin" || opts.platform === "freebsd" || opts.platform === "linux" || opts.platform === "sunos") opts.platform = "UNIX";
				if (opts.platform === "win32") opts.platform = "DOS";
				var comment = opts.comment || this.comment || "";
				worker = generate.generateWorker(this, opts, comment);
			} catch (e) {
				worker = new GenericWorker("error");
				worker.error(e);
			}
			return new StreamHelper(worker, opts.type || "string", opts.mimeType);
		},
		/**
		* Generate the complete zip file asynchronously.
		* @see generateInternalStream
		*/
		generateAsync: function(options, onUpdate) {
			return this.generateInternalStream(options).accumulate(onUpdate);
		},
		/**
		* Generate the complete zip file asynchronously.
		* @see generateInternalStream
		*/
		generateNodeStream: function(options, onUpdate) {
			options = options || {};
			if (!options.type) options.type = "nodebuffer";
			return this.generateInternalStream(options).toNodejsStream(onUpdate);
		}
	};
}));
// node_modules/jszip/lib/reader/DataReader.js
var require_DataReader = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var utils = require_utils();
	function DataReader(data) {
		this.data = data;
		this.length = data.length;
		this.index = 0;
		this.zero = 0;
	}
	DataReader.prototype = {
		/**
		* Check that the offset will not go too far.
		* @param {string} offset the additional offset to check.
		* @throws {Error} an Error if the offset is out of bounds.
		*/
		checkOffset: function(offset) {
			this.checkIndex(this.index + offset);
		},
		/**
		* Check that the specified index will not be too far.
		* @param {string} newIndex the index to check.
		* @throws {Error} an Error if the index is out of bounds.
		*/
		checkIndex: function(newIndex) {
			if (this.length < this.zero + newIndex || newIndex < 0) throw new Error("End of data reached (data length = " + this.length + ", asked index = " + newIndex + "). Corrupted zip ?");
		},
		/**
		* Change the index.
		* @param {number} newIndex The new index.
		* @throws {Error} if the new index is out of the data.
		*/
		setIndex: function(newIndex) {
			this.checkIndex(newIndex);
			this.index = newIndex;
		},
		/**
		* Skip the next n bytes.
		* @param {number} n the number of bytes to skip.
		* @throws {Error} if the new index is out of the data.
		*/
		skip: function(n) {
			this.setIndex(this.index + n);
		},
		/**
		* Get the byte at the specified index.
		* @param {number} i the index to use.
		* @return {number} a byte.
		*/
		byteAt: function() {},
		/**
		* Get the next number with a given byte size.
		* @param {number} size the number of bytes to read.
		* @return {number} the corresponding number.
		*/
		readInt: function(size) {
			var result = 0, i;
			this.checkOffset(size);
			for (i = this.index + size - 1; i >= this.index; i--) result = (result << 8) + this.byteAt(i);
			this.index += size;
			return result;
		},
		/**
		* Get the next string with a given byte size.
		* @param {number} size the number of bytes to read.
		* @return {string} the corresponding string.
		*/
		readString: function(size) {
			return utils.transformTo("string", this.readData(size));
		},
		/**
		* Get raw data without conversion, <size> bytes.
		* @param {number} size the number of bytes to read.
		* @return {Object} the raw data, implementation specific.
		*/
		readData: function() {},
		/**
		* Find the last occurrence of a zip signature (4 bytes).
		* @param {string} sig the signature to find.
		* @return {number} the index of the last occurrence, -1 if not found.
		*/
		lastIndexOfSignature: function() {},
		/**
		* Read the signature (4 bytes) at the current position and compare it with sig.
		* @param {string} sig the expected signature
		* @return {boolean} true if the signature matches, false otherwise.
		*/
		readAndCheckSignature: function() {},
		/**
		* Get the next date.
		* @return {Date} the date.
		*/
		readDate: function() {
			var dostime = this.readInt(4);
			return new Date(Date.UTC((dostime >> 25 & 127) + 1980, (dostime >> 21 & 15) - 1, dostime >> 16 & 31, dostime >> 11 & 31, dostime >> 5 & 63, (dostime & 31) << 1));
		}
	};
	module.exports = DataReader;
}));
// node_modules/jszip/lib/reader/ArrayReader.js
var require_ArrayReader = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var DataReader = require_DataReader();
	var utils = require_utils();
	function ArrayReader(data) {
		DataReader.call(this, data);
		for (var i = 0; i < this.data.length; i++) data[i] = data[i] & 255;
	}
	utils.inherits(ArrayReader, DataReader);
	/**
	* @see DataReader.byteAt
	*/
	ArrayReader.prototype.byteAt = function(i) {
		return this.data[this.zero + i];
	};
	/**
	* @see DataReader.lastIndexOfSignature
	*/
	ArrayReader.prototype.lastIndexOfSignature = function(sig) {
		var sig0 = sig.charCodeAt(0), sig1 = sig.charCodeAt(1), sig2 = sig.charCodeAt(2), sig3 = sig.charCodeAt(3);
		for (var i = this.length - 4; i >= 0; --i) if (this.data[i] === sig0 && this.data[i + 1] === sig1 && this.data[i + 2] === sig2 && this.data[i + 3] === sig3) return i - this.zero;
		return -1;
	};
	/**
	* @see DataReader.readAndCheckSignature
	*/
	ArrayReader.prototype.readAndCheckSignature = function(sig) {
		var sig0 = sig.charCodeAt(0), sig1 = sig.charCodeAt(1), sig2 = sig.charCodeAt(2), sig3 = sig.charCodeAt(3), data = this.readData(4);
		return sig0 === data[0] && sig1 === data[1] && sig2 === data[2] && sig3 === data[3];
	};
	/**
	* @see DataReader.readData
	*/
	ArrayReader.prototype.readData = function(size) {
		this.checkOffset(size);
		if (size === 0) return [];
		var result = this.data.slice(this.zero + this.index, this.zero + this.index + size);
		this.index += size;
		return result;
	};
	module.exports = ArrayReader;
}));
// node_modules/jszip/lib/reader/StringReader.js
var require_StringReader = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var DataReader = require_DataReader();
	var utils = require_utils();
	function StringReader(data) {
		DataReader.call(this, data);
	}
	utils.inherits(StringReader, DataReader);
	/**
	* @see DataReader.byteAt
	*/
	StringReader.prototype.byteAt = function(i) {
		return this.data.charCodeAt(this.zero + i);
	};
	/**
	* @see DataReader.lastIndexOfSignature
	*/
	StringReader.prototype.lastIndexOfSignature = function(sig) {
		return this.data.lastIndexOf(sig) - this.zero;
	};
	/**
	* @see DataReader.readAndCheckSignature
	*/
	StringReader.prototype.readAndCheckSignature = function(sig) {
		return sig === this.readData(4);
	};
	/**
	* @see DataReader.readData
	*/
	StringReader.prototype.readData = function(size) {
		this.checkOffset(size);
		var result = this.data.slice(this.zero + this.index, this.zero + this.index + size);
		this.index += size;
		return result;
	};
	module.exports = StringReader;
}));
// node_modules/jszip/lib/reader/Uint8ArrayReader.js
var require_Uint8ArrayReader = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var ArrayReader = require_ArrayReader();
	var utils = require_utils();
	function Uint8ArrayReader(data) {
		ArrayReader.call(this, data);
	}
	utils.inherits(Uint8ArrayReader, ArrayReader);
	/**
	* @see DataReader.readData
	*/
	Uint8ArrayReader.prototype.readData = function(size) {
		this.checkOffset(size);
		if (size === 0) return /* @__PURE__ */ new Uint8Array(0);
		var result = this.data.subarray(this.zero + this.index, this.zero + this.index + size);
		this.index += size;
		return result;
	};
	module.exports = Uint8ArrayReader;
}));
// node_modules/jszip/lib/reader/NodeBufferReader.js
var require_NodeBufferReader = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Uint8ArrayReader = require_Uint8ArrayReader();
	var utils = require_utils();
	function NodeBufferReader(data) {
		Uint8ArrayReader.call(this, data);
	}
	utils.inherits(NodeBufferReader, Uint8ArrayReader);
	/**
	* @see DataReader.readData
	*/
	NodeBufferReader.prototype.readData = function(size) {
		this.checkOffset(size);
		var result = this.data.slice(this.zero + this.index, this.zero + this.index + size);
		this.index += size;
		return result;
	};
	module.exports = NodeBufferReader;
}));
// node_modules/jszip/lib/reader/readerFor.js
var require_readerFor = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var utils = require_utils();
	var support = require_support();
	var ArrayReader = require_ArrayReader();
	var StringReader = require_StringReader();
	var NodeBufferReader = require_NodeBufferReader();
	var Uint8ArrayReader = require_Uint8ArrayReader();
	/**
	* Create a reader adapted to the data.
	* @param {String|ArrayBuffer|Uint8Array|Buffer} data the data to read.
	* @return {DataReader} the data reader.
	*/
	module.exports = function(data) {
		var type = utils.getTypeOf(data);
		utils.checkSupport(type);
		if (type === "string" && !support.uint8array) return new StringReader(data);
		if (type === "nodebuffer") return new NodeBufferReader(data);
		if (support.uint8array) return new Uint8ArrayReader(utils.transformTo("uint8array", data));
		return new ArrayReader(utils.transformTo("array", data));
	};
}));
// node_modules/jszip/lib/zipEntry.js
var require_zipEntry = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var readerFor = require_readerFor();
	var utils = require_utils();
	var CompressedObject = require_compressedObject();
	var crc32fn = require_crc32$1();
	var utf8 = require_utf8();
	var compressions = require_compressions();
	var support = require_support();
	var MADE_BY_DOS = 0;
	var MADE_BY_UNIX = 3;
	/**
	* Find a compression registered in JSZip.
	* @param {string} compressionMethod the method magic to find.
	* @return {Object|null} the JSZip compression object, null if none found.
	*/
	var findCompression = function(compressionMethod) {
		for (var method in compressions) {
			if (!Object.prototype.hasOwnProperty.call(compressions, method)) continue;
			if (compressions[method].magic === compressionMethod) return compressions[method];
		}
		return null;
	};
	/**
	* An entry in the zip file.
	* @constructor
	* @param {Object} options Options of the current file.
	* @param {Object} loadOptions Options for loading the stream.
	*/
	function ZipEntry(options, loadOptions) {
		this.options = options;
		this.loadOptions = loadOptions;
	}
	ZipEntry.prototype = {
		/**
		* say if the file is encrypted.
		* @return {boolean} true if the file is encrypted, false otherwise.
		*/
		isEncrypted: function() {
			return (this.bitFlag & 1) === 1;
		},
		/**
		* say if the file has utf-8 filename/comment.
		* @return {boolean} true if the filename/comment is in utf-8, false otherwise.
		*/
		useUTF8: function() {
			return (this.bitFlag & 2048) === 2048;
		},
		/**
		* Read the local part of a zip file and add the info in this object.
		* @param {DataReader} reader the reader to use.
		*/
		readLocalPart: function(reader) {
			var compression, localExtraFieldsLength;
			reader.skip(22);
			this.fileNameLength = reader.readInt(2);
			localExtraFieldsLength = reader.readInt(2);
			this.fileName = reader.readData(this.fileNameLength);
			reader.skip(localExtraFieldsLength);
			if (this.compressedSize === -1 || this.uncompressedSize === -1) throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");
			compression = findCompression(this.compressionMethod);
			if (compression === null) throw new Error("Corrupted zip : compression " + utils.pretty(this.compressionMethod) + " unknown (inner file : " + utils.transformTo("string", this.fileName) + ")");
			this.decompressed = new CompressedObject(this.compressedSize, this.uncompressedSize, this.crc32, compression, reader.readData(this.compressedSize));
		},
		/**
		* Read the central part of a zip file and add the info in this object.
		* @param {DataReader} reader the reader to use.
		*/
		readCentralPart: function(reader) {
			this.versionMadeBy = reader.readInt(2);
			reader.skip(2);
			this.bitFlag = reader.readInt(2);
			this.compressionMethod = reader.readString(2);
			this.date = reader.readDate();
			this.crc32 = reader.readInt(4);
			this.compressedSize = reader.readInt(4);
			this.uncompressedSize = reader.readInt(4);
			var fileNameLength = reader.readInt(2);
			this.extraFieldsLength = reader.readInt(2);
			this.fileCommentLength = reader.readInt(2);
			this.diskNumberStart = reader.readInt(2);
			this.internalFileAttributes = reader.readInt(2);
			this.externalFileAttributes = reader.readInt(4);
			this.localHeaderOffset = reader.readInt(4);
			if (this.isEncrypted()) throw new Error("Encrypted zip are not supported");
			reader.skip(fileNameLength);
			this.readExtraFields(reader);
			this.parseZIP64ExtraField(reader);
			this.fileComment = reader.readData(this.fileCommentLength);
		},
		/**
		* Parse the external file attributes and get the unix/dos permissions.
		*/
		processAttributes: function() {
			this.unixPermissions = null;
			this.dosPermissions = null;
			var madeBy = this.versionMadeBy >> 8;
			this.dir = this.externalFileAttributes & 16 ? true : false;
			if (madeBy === MADE_BY_DOS) this.dosPermissions = this.externalFileAttributes & 63;
			if (madeBy === MADE_BY_UNIX) this.unixPermissions = this.externalFileAttributes >> 16 & 65535;
			if (!this.dir && this.fileNameStr.slice(-1) === "/") this.dir = true;
		},
		/**
		* Parse the ZIP64 extra field and merge the info in the current ZipEntry.
		* @param {DataReader} reader the reader to use.
		*/
		parseZIP64ExtraField: function() {
			if (!this.extraFields[1]) return;
			var extraReader = readerFor(this.extraFields[1].value);
			if (this.uncompressedSize === utils.MAX_VALUE_32BITS) this.uncompressedSize = extraReader.readInt(8);
			if (this.compressedSize === utils.MAX_VALUE_32BITS) this.compressedSize = extraReader.readInt(8);
			if (this.localHeaderOffset === utils.MAX_VALUE_32BITS) this.localHeaderOffset = extraReader.readInt(8);
			if (this.diskNumberStart === utils.MAX_VALUE_32BITS) this.diskNumberStart = extraReader.readInt(4);
		},
		/**
		* Read the central part of a zip file and add the info in this object.
		* @param {DataReader} reader the reader to use.
		*/
		readExtraFields: function(reader) {
			var end = reader.index + this.extraFieldsLength, extraFieldId, extraFieldLength, extraFieldValue;
			if (!this.extraFields) this.extraFields = {};
			while (reader.index + 4 < end) {
				extraFieldId = reader.readInt(2);
				extraFieldLength = reader.readInt(2);
				extraFieldValue = reader.readData(extraFieldLength);
				this.extraFields[extraFieldId] = {
					id: extraFieldId,
					length: extraFieldLength,
					value: extraFieldValue
				};
			}
			reader.setIndex(end);
		},
		/**
		* Apply an UTF8 transformation if needed.
		*/
		handleUTF8: function() {
			var decodeParamType = support.uint8array ? "uint8array" : "array";
			if (this.useUTF8()) {
				this.fileNameStr = utf8.utf8decode(this.fileName);
				this.fileCommentStr = utf8.utf8decode(this.fileComment);
			} else {
				var upath = this.findExtraFieldUnicodePath();
				if (upath !== null) this.fileNameStr = upath;
				else {
					var fileNameByteArray = utils.transformTo(decodeParamType, this.fileName);
					this.fileNameStr = this.loadOptions.decodeFileName(fileNameByteArray);
				}
				var ucomment = this.findExtraFieldUnicodeComment();
				if (ucomment !== null) this.fileCommentStr = ucomment;
				else {
					var commentByteArray = utils.transformTo(decodeParamType, this.fileComment);
					this.fileCommentStr = this.loadOptions.decodeFileName(commentByteArray);
				}
			}
		},
		/**
		* Find the unicode path declared in the extra field, if any.
		* @return {String} the unicode path, null otherwise.
		*/
		findExtraFieldUnicodePath: function() {
			var upathField = this.extraFields[28789];
			if (upathField) {
				var extraReader = readerFor(upathField.value);
				if (extraReader.readInt(1) !== 1) return null;
				if (crc32fn(this.fileName) !== extraReader.readInt(4)) return null;
				return utf8.utf8decode(extraReader.readData(upathField.length - 5));
			}
			return null;
		},
		/**
		* Find the unicode comment declared in the extra field, if any.
		* @return {String} the unicode comment, null otherwise.
		*/
		findExtraFieldUnicodeComment: function() {
			var ucommentField = this.extraFields[25461];
			if (ucommentField) {
				var extraReader = readerFor(ucommentField.value);
				if (extraReader.readInt(1) !== 1) return null;
				if (crc32fn(this.fileComment) !== extraReader.readInt(4)) return null;
				return utf8.utf8decode(extraReader.readData(ucommentField.length - 5));
			}
			return null;
		}
	};
	module.exports = ZipEntry;
}));
// node_modules/jszip/lib/zipEntries.js
var require_zipEntries = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var readerFor = require_readerFor();
	var utils = require_utils();
	var sig = require_signature();
	var ZipEntry = require_zipEntry();
	var support = require_support();
	/**
	* All the entries in the zip file.
	* @constructor
	* @param {Object} loadOptions Options for loading the stream.
	*/
	function ZipEntries(loadOptions) {
		this.files = [];
		this.loadOptions = loadOptions;
	}
	ZipEntries.prototype = {
		/**
		* Check that the reader is on the specified signature.
		* @param {string} expectedSignature the expected signature.
		* @throws {Error} if it is an other signature.
		*/
		checkSignature: function(expectedSignature) {
			if (!this.reader.readAndCheckSignature(expectedSignature)) {
				this.reader.index -= 4;
				var signature = this.reader.readString(4);
				throw new Error("Corrupted zip or bug: unexpected signature (" + utils.pretty(signature) + ", expected " + utils.pretty(expectedSignature) + ")");
			}
		},
		/**
		* Check if the given signature is at the given index.
		* @param {number} askedIndex the index to check.
		* @param {string} expectedSignature the signature to expect.
		* @return {boolean} true if the signature is here, false otherwise.
		*/
		isSignature: function(askedIndex, expectedSignature) {
			var currentIndex = this.reader.index;
			this.reader.setIndex(askedIndex);
			var result = this.reader.readString(4) === expectedSignature;
			this.reader.setIndex(currentIndex);
			return result;
		},
		/**
		* Read the end of the central directory.
		*/
		readBlockEndOfCentral: function() {
			this.diskNumber = this.reader.readInt(2);
			this.diskWithCentralDirStart = this.reader.readInt(2);
			this.centralDirRecordsOnThisDisk = this.reader.readInt(2);
			this.centralDirRecords = this.reader.readInt(2);
			this.centralDirSize = this.reader.readInt(4);
			this.centralDirOffset = this.reader.readInt(4);
			this.zipCommentLength = this.reader.readInt(2);
			var zipComment = this.reader.readData(this.zipCommentLength);
			var decodeParamType = support.uint8array ? "uint8array" : "array";
			var decodeContent = utils.transformTo(decodeParamType, zipComment);
			this.zipComment = this.loadOptions.decodeFileName(decodeContent);
		},
		/**
		* Read the end of the Zip 64 central directory.
		* Not merged with the method readEndOfCentral :
		* The end of central can coexist with its Zip64 brother,
		* I don't want to read the wrong number of bytes !
		*/
		readBlockZip64EndOfCentral: function() {
			this.zip64EndOfCentralSize = this.reader.readInt(8);
			this.reader.skip(4);
			this.diskNumber = this.reader.readInt(4);
			this.diskWithCentralDirStart = this.reader.readInt(4);
			this.centralDirRecordsOnThisDisk = this.reader.readInt(8);
			this.centralDirRecords = this.reader.readInt(8);
			this.centralDirSize = this.reader.readInt(8);
			this.centralDirOffset = this.reader.readInt(8);
			this.zip64ExtensibleData = {};
			var extraDataSize = this.zip64EndOfCentralSize - 44, index = 0, extraFieldId, extraFieldLength, extraFieldValue;
			while (index < extraDataSize) {
				extraFieldId = this.reader.readInt(2);
				extraFieldLength = this.reader.readInt(4);
				extraFieldValue = this.reader.readData(extraFieldLength);
				this.zip64ExtensibleData[extraFieldId] = {
					id: extraFieldId,
					length: extraFieldLength,
					value: extraFieldValue
				};
			}
		},
		/**
		* Read the end of the Zip 64 central directory locator.
		*/
		readBlockZip64EndOfCentralLocator: function() {
			this.diskWithZip64CentralDirStart = this.reader.readInt(4);
			this.relativeOffsetEndOfZip64CentralDir = this.reader.readInt(8);
			this.disksCount = this.reader.readInt(4);
			if (this.disksCount > 1) throw new Error("Multi-volumes zip are not supported");
		},
		/**
		* Read the local files, based on the offset read in the central part.
		*/
		readLocalFiles: function() {
			var i = 0, file;
			for (; i < this.files.length; i++) {
				file = this.files[i];
				this.reader.setIndex(file.localHeaderOffset);
				this.checkSignature(sig.LOCAL_FILE_HEADER);
				file.readLocalPart(this.reader);
				file.handleUTF8();
				file.processAttributes();
			}
		},
		/**
		* Read the central directory.
		*/
		readCentralDir: function() {
			var file;
			this.reader.setIndex(this.centralDirOffset);
			while (this.reader.readAndCheckSignature(sig.CENTRAL_FILE_HEADER)) {
				file = new ZipEntry({ zip64: this.zip64 }, this.loadOptions);
				file.readCentralPart(this.reader);
				this.files.push(file);
			}
			if (this.centralDirRecords !== this.files.length) {
				if (this.centralDirRecords !== 0 && this.files.length === 0) throw new Error("Corrupted zip or bug: expected " + this.centralDirRecords + " records in central dir, got " + this.files.length);
			}
		},
		/**
		* Read the end of central directory.
		*/
		readEndOfCentral: function() {
			var offset = this.reader.lastIndexOfSignature(sig.CENTRAL_DIRECTORY_END);
			if (offset < 0) {
				if (!this.isSignature(0, sig.LOCAL_FILE_HEADER)) throw new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html");
				else throw new Error("Corrupted zip: can't find end of central directory");
			}
			this.reader.setIndex(offset);
			var endOfCentralDirOffset = offset;
			this.checkSignature(sig.CENTRAL_DIRECTORY_END);
			this.readBlockEndOfCentral();
			if (this.diskNumber === utils.MAX_VALUE_16BITS || this.diskWithCentralDirStart === utils.MAX_VALUE_16BITS || this.centralDirRecordsOnThisDisk === utils.MAX_VALUE_16BITS || this.centralDirRecords === utils.MAX_VALUE_16BITS || this.centralDirSize === utils.MAX_VALUE_32BITS || this.centralDirOffset === utils.MAX_VALUE_32BITS) {
				this.zip64 = true;
				offset = this.reader.lastIndexOfSignature(sig.ZIP64_CENTRAL_DIRECTORY_LOCATOR);
				if (offset < 0) throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");
				this.reader.setIndex(offset);
				this.checkSignature(sig.ZIP64_CENTRAL_DIRECTORY_LOCATOR);
				this.readBlockZip64EndOfCentralLocator();
				if (!this.isSignature(this.relativeOffsetEndOfZip64CentralDir, sig.ZIP64_CENTRAL_DIRECTORY_END)) {
					this.relativeOffsetEndOfZip64CentralDir = this.reader.lastIndexOfSignature(sig.ZIP64_CENTRAL_DIRECTORY_END);
					if (this.relativeOffsetEndOfZip64CentralDir < 0) throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");
				}
				this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir);
				this.checkSignature(sig.ZIP64_CENTRAL_DIRECTORY_END);
				this.readBlockZip64EndOfCentral();
			}
			var expectedEndOfCentralDirOffset = this.centralDirOffset + this.centralDirSize;
			if (this.zip64) {
				expectedEndOfCentralDirOffset += 20;
				expectedEndOfCentralDirOffset += 12 + this.zip64EndOfCentralSize;
			}
			var extraBytes = endOfCentralDirOffset - expectedEndOfCentralDirOffset;
			if (extraBytes > 0) {
				if (this.isSignature(endOfCentralDirOffset, sig.CENTRAL_FILE_HEADER)) {} else this.reader.zero = extraBytes;
			} else if (extraBytes < 0) throw new Error("Corrupted zip: missing " + Math.abs(extraBytes) + " bytes.");
		},
		prepareReader: function(data) {
			this.reader = readerFor(data);
		},
		/**
		* Read a zip file and create ZipEntries.
		* @param {String|ArrayBuffer|Uint8Array|Buffer} data the binary string representing a zip file.
		*/
		load: function(data) {
			this.prepareReader(data);
			this.readEndOfCentral();
			this.readCentralDir();
			this.readLocalFiles();
		}
	};
	module.exports = ZipEntries;
}));
// node_modules/jszip/lib/load.js
var require_load = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var utils = require_utils();
	var external = require_external();
	var utf8 = require_utf8();
	var ZipEntries = require_zipEntries();
	var Crc32Probe = require_Crc32Probe();
	var nodejsUtils = require_nodejsUtils();
	/**
	* Check the CRC32 of an entry.
	* @param {ZipEntry} zipEntry the zip entry to check.
	* @return {Promise} the result.
	*/
	function checkEntryCRC32(zipEntry) {
		return new external.Promise(function(resolve, reject) {
			var worker = zipEntry.decompressed.getContentWorker().pipe(new Crc32Probe());
			worker.on("error", function(e) {
				reject(e);
			}).on("end", function() {
				if (worker.streamInfo.crc32 !== zipEntry.decompressed.crc32) reject(/* @__PURE__ */ new Error("Corrupted zip : CRC32 mismatch"));
				else resolve();
			}).resume();
		});
	}
	module.exports = function(data, options) {
		var zip = this;
		options = utils.extend(options || {}, {
			base64: false,
			checkCRC32: false,
			optimizedBinaryString: false,
			createFolders: false,
			decodeFileName: utf8.utf8decode
		});
		if (nodejsUtils.isNode && nodejsUtils.isStream(data)) return external.Promise.reject(/* @__PURE__ */ new Error("JSZip can't accept a stream when loading a zip file."));
		return utils.prepareContent("the loaded zip file", data, true, options.optimizedBinaryString, options.base64).then(function(data) {
			var zipEntries = new ZipEntries(options);
			zipEntries.load(data);
			return zipEntries;
		}).then(function checkCRC32(zipEntries) {
			var promises = [external.Promise.resolve(zipEntries)];
			var files = zipEntries.files;
			if (options.checkCRC32) for (var i = 0; i < files.length; i++) promises.push(checkEntryCRC32(files[i]));
			return external.Promise.all(promises);
		}).then(function addFiles(results) {
			var zipEntries = results.shift();
			var files = zipEntries.files;
			for (var i = 0; i < files.length; i++) {
				var input = files[i];
				var unsafeName = input.fileNameStr;
				var safeName = utils.resolve(input.fileNameStr);
				zip.file(safeName, input.decompressed, {
					binary: true,
					optimizedBinaryString: true,
					date: input.date,
					dir: input.dir,
					comment: input.fileCommentStr.length ? input.fileCommentStr : null,
					unixPermissions: input.unixPermissions,
					dosPermissions: input.dosPermissions,
					createFolders: options.createFolders
				});
				if (!input.dir) zip.file(safeName).unsafeOriginalName = unsafeName;
			}
			if (zipEntries.zipComment.length) zip.comment = zipEntries.zipComment;
			return zip;
		});
	};
}));
// src/draw.ts
var import_lib = /* @__PURE__ */ __toESM((/* @__PURE__ */ __commonJSMin(((exports, module) => {
	/**
	* Representation a of zip file in js
	* @constructor
	*/
	function JSZip() {
		if (!(this instanceof JSZip)) return new JSZip();
		if (arguments.length) throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");
		this.files = Object.create(null);
		this.comment = null;
		this.root = "";
		this.clone = function() {
			var newObj = new JSZip();
			for (var i in this) if (typeof this[i] !== "function") newObj[i] = this[i];
			return newObj;
		};
	}
	JSZip.prototype = require_object();
	JSZip.prototype.loadAsync = require_load();
	JSZip.support = require_support();
	JSZip.defaults = require_defaults();
	JSZip.version = "3.10.2";
	JSZip.loadAsync = function(content, options) {
		return new JSZip().loadAsync(content, options);
	};
	JSZip.external = require_external();
	module.exports = JSZip;
})))(), 1);
/** Does this pad have copper on physical layer `layer`? SMD: top only. THT: every layer. */
const padOnLayer = (p, layer) => p.type === "tht" ? true : p.type === "smd" ? layer === 0 && p.top : false;
/** Net filled solid on this layer (inner plane or legacy 2-layer bottom pour), or -1. */
function fillNetOf(board, layer) {
	const pl = board.planes.find((q) => q.layer === layer);
	if (pl) return pl.net;
	return board.pourNet >= 0 && layer === board.layers - 1 ? board.pourNet : -1;
}
// src/font.ts
const G = {
	A: ["0,0 0,4 2,6 4,4 4,0", "0,3 4,3"],
	B: ["0,0 0,6 3,6 4,5 4,4 3,3 0,3", "3,3 4,2 4,1 3,0 0,0"],
	C: ["4,5 3,6 1,6 0,5 0,1 1,0 3,0 4,1"],
	D: ["0,0 0,6 2,6 4,4 4,2 2,0 0,0"],
	E: ["4,0 0,0 0,6 4,6", "0,3 3,3"],
	F: ["0,0 0,6 4,6", "0,3 3,3"],
	G: ["4,5 3,6 1,6 0,5 0,1 1,0 3,0 4,1 4,3 2,3"],
	H: [
		"0,0 0,6",
		"4,0 4,6",
		"0,3 4,3"
	],
	I: [
		"1,0 3,0",
		"2,0 2,6",
		"1,6 3,6"
	],
	J: ["0,1 1,0 2,0 3,1 3,6", "2,6 4,6"],
	K: [
		"0,0 0,6",
		"4,6 0,2",
		"1.3,3.3 4,0"
	],
	L: ["0,6 0,0 4,0"],
	M: ["0,0 0,6 2,3 4,6 4,0"],
	N: ["0,0 0,6 4,0 4,6"],
	O: ["1,0 0,1 0,5 1,6 3,6 4,5 4,1 3,0 1,0"],
	P: ["0,0 0,6 3,6 4,5 4,4 3,3 0,3"],
	Q: ["1,0 0,1 0,5 1,6 3,6 4,5 4,1 3,0 1,0", "2.5,1.5 4,0"],
	R: ["0,0 0,6 3,6 4,5 4,4 3,3 0,3", "2,3 4,0"],
	S: ["4,5 3,6 1,6 0,5 0,4 1,3 3,3 4,2 4,1 3,0 1,0 0,1"],
	T: ["0,6 4,6", "2,6 2,0"],
	U: ["0,6 0,1 1,0 3,0 4,1 4,6"],
	V: ["0,6 2,0 4,6"],
	W: ["0,6 1,0 2,3 3,0 4,6"],
	X: ["0,0 4,6", "0,6 4,0"],
	Y: ["0,6 2,3 4,6", "2,3 2,0"],
	Z: ["0,6 4,6 0,0 4,0"],
	"0": ["1,0 0,1 0,5 1,6 3,6 4,5 4,1 3,0 1,0", "0.6,1 3.4,5"],
	"1": ["1,5 2,6 2,0", "1,0 3,0"],
	"2": ["0,5 1,6 3,6 4,5 4,4 0,0 4,0"],
	"3": ["0,5 1,6 3,6 4,5 4,4 3,3 4,2 4,1 3,0 1,0 0,1", "1.5,3 3,3"],
	"4": ["3,0 3,6 0,2 4,2"],
	"5": ["4,6 0,6 0,3 3,3 4,2 4,1 3,0 1,0 0,1"],
	"6": ["4,5 3,6 1,6 0,5 0,1 1,0 3,0 4,1 4,2 3,3 0,3"],
	"7": ["0,6 4,6 1,0"],
	"8": ["1,3 0,4 0,5 1,6 3,6 4,5 4,4 3,3 1,3 0,2 0,1 1,0 3,0 4,1 4,2 3,3"],
	"9": ["0,1 1,0 3,0 4,1 4,5 3,6 1,6 0,5 0,4 1,3 4,3"],
	"-": ["1,3 3,3"],
	"+": ["0,3 4,3", "2,1 2,5"],
	".": ["1.8,0 2.2,0 2.2,0.4 1.8,0.4 1.8,0"],
	",": ["2.2,0.4 1.6,-0.8"],
	_: ["0,0 4,0"],
	"/": ["0,0 4,6"],
	"(": ["3,6 2,5 2,1 3,0"],
	")": ["1,6 2,5 2,1 1,0"],
	":": ["2,1 2,1.4", "2,4 2,4.4"],
	"=": ["0,2 4,2", "0,4 4,4"],
	"!": ["2,6 2,2", "2,0 2,0.4"],
	"#": [
		"1,0 1,6",
		"3,0 3,6",
		"0,2 4,2",
		"0,4 4,4"
	],
	"%": [
		"0,0 4,6",
		"0,6 1,6 1,5 0,5 0,6",
		"3,1 4,1 4,0 3,0 3,1"
	],
	"*": [
		"2,1 2,5",
		"0.5,2 3.5,4",
		"0.5,4 3.5,2"
	],
	"<": ["4,5 0,3 4,1"],
	">": ["0,5 4,3 0,1"],
	"\"": ["1,6 1,4.5", "3,6 3,4.5"],
	"'": ["2,6 2,4.5"],
	"?": ["0,5 1,6 3,6 4,5 4,4 2,3 2,2", "2,0 2,0.4"],
	"&": ["4,0 1,4 1,5 2,6 3,5 3,4 0,2 0,1 1,0 2,0 4,2"],
	"@": ["3,2 3,4 1,4 1,2 3,2 4,2 4,5 3,6 1,6 0,5 0,1 1,0 4,0"]
};
const parsed = {};
for (const [k, v] of Object.entries(G)) parsed[k] = v.map((s) => s.split(" ").map((p) => p.split(",").map(Number)));
/**
* Convert text to polylines in board coordinates.
* (x, y) is the text anchor (centre), h is cap height, rot in degrees CCW.
*/
function textStrokes(text, x, y, h, rot = 0, mirror = false) {
	const s = h / 6;
	const adv = 5 * s;
	const chars = [...text.toUpperCase().replace(/Ω/g, "R").replace(/µ|μ/g, "U")];
	const totalW = chars.length * adv - s;
	const out = [];
	const c = Math.cos(rot * Math.PI / 180);
	const sn = Math.sin(rot * Math.PI / 180);
	chars.forEach((ch, i) => {
		const g = parsed[ch];
		if (!g) return;
		for (const line of g) out.push(line.map(([gx, gy]) => {
			let lx = -totalW / 2 + i * adv + gx * s;
			const ly = -h / 2 + gy * s;
			if (mirror) lx = -lx;
			return [x + lx * c - ly * sn, y + lx * sn + ly * c];
		}));
	});
	return out;
}
function textWidth(text, h) {
	return Math.max(0, [...text].length * (5 * h) / 6 - h / 6);
}
// src/silk.ts
const LINE_W = .15;
function clipSegment(a, b, rects) {
	let keep = [[0, 1]];
	const dx = b[0] - a[0], dy = b[1] - a[1];
	for (const r of rects) {
		let t0 = 0, t1 = 1;
		const p = [
			-dx,
			dx,
			-dy,
			dy
		];
		const q = [
			a[0] - r.x0,
			r.x1 - a[0],
			a[1] - r.y0,
			r.y1 - a[1]
		];
		let hit = true;
		for (let i = 0; i < 4; i++) {
			if (Math.abs(p[i]) < 1e-12) {
				if (q[i] < 0) {
					hit = false;
					break;
				}
				continue;
			}
			const t = q[i] / p[i];
			if (p[i] < 0) t0 = Math.max(t0, t);
			else t1 = Math.min(t1, t);
		}
		if (!hit || t0 >= t1) continue;
		const next = [];
		for (const [s, e] of keep) {
			if (e <= t0 || s >= t1) {
				next.push([s, e]);
				continue;
			}
			if (s < t0) next.push([s, t0]);
			if (e > t1) next.push([t1, e]);
		}
		keep = next;
	}
	return keep.filter(([s, e]) => (e - s) * Math.hypot(dx, dy) > .2).map(([s, e]) => [[a[0] + dx * s, a[1] + dy * s], [a[0] + dx * e, a[1] + dy * e]]);
}
function buildSilk(board) {
	const lines = [];
	const texts = [];
	const padRects = board.pads.map((p) => ({
		x0: p.x - p.w / 2 - .2,
		y0: p.y - p.h / 2 - .2,
		x1: p.x + p.w / 2 + .2,
		y1: p.y + p.h / 2 + .2
	}));
	const bodies = [];
	const bodyOf = /* @__PURE__ */ new Map();
	for (const c of board.comps) {
		if (c.fp.body.kind === "hole") continue;
		const swap = c.rot % 180 !== 0;
		const bw = (swap ? c.fp.body.h : c.fp.body.w) / 2 + .1;
		const bh = (swap ? c.fp.body.w : c.fp.body.h) / 2 + .1;
		const r = {
			x0: c.x - bw,
			y0: c.y - bh,
			x1: c.x + bw,
			y1: c.y + bh
		};
		bodies.push(r);
		bodyOf.set(c.ref, r);
		const corners = [
			[r.x0, r.y0],
			[r.x1, r.y0],
			[r.x1, r.y1],
			[r.x0, r.y1]
		];
		for (let i = 0; i < 4; i++) for (const seg of clipSegment(corners[i], corners[(i + 1) % 4], padRects)) lines.push({
			pts: seg,
			w: LINE_W
		});
		if (/LED|D_|CP_|SOT|SOIC|TSSOP|LQFP|DIP|ESP32|PinHeader_2/.test(c.fp.id) || c.fp.pinCount > 2) {
			const p1 = c.fp.pads.find((p) => p.pin === "1");
			if (p1) {
				const [dx, dy] = rotPt(p1.x, p1.y, c.rot);
				const px = c.x + dx, py = c.y + dy;
				const vx = px - c.x, vy = py - c.y;
				const len = Math.hypot(vx, vy) || 1;
				const pw = swap ? p1.h : p1.w, ph = swap ? p1.w : p1.h;
				const off = Math.max(pw, ph) / 2 + .45;
				let mx = px + vx / len * off, my = py + vy / len * off;
				if (!Number.isFinite(mx)) {
					mx = px;
					my = py;
				}
				if (!padRects.some((pr) => mx > pr.x0 - .1 && mx < pr.x1 + .1 && my > pr.y0 - .1 && my < pr.y1 + .1)) {
					const d = .15;
					lines.push({
						pts: [[mx - d, my], [mx + d, my]],
						w: .3
					});
				}
			}
		}
	}
	const used = [];
	const inside = (r) => r.x0 > .5 && r.y0 > .5 && r.x1 < board.width - .5 && r.y1 < board.height - .5;
	const clash = (r, self) => padRects.some((p) => over(r, p)) || used.some((u) => over(r, u)) || bodies.some((b) => b !== self && over(r, b));
	board.comps.forEach((c) => {
		if (c.fp.body.kind === "hole") return;
		const cr = courtyardRect(c.fp, c.x, c.y, c.rot);
		const self = bodies[board.comps.filter((k) => k.fp.body.kind !== "hole").indexOf(c)];
		for (const h of [1, .8]) {
			const tw = textWidth(c.ref, h);
			const cands = [
				[c.x, cr.y1 + h / 2 + .15],
				[c.x, cr.y0 - h / 2 - .15],
				[cr.x0 - tw / 2 - .2, c.y],
				[cr.x1 + tw / 2 + .2, c.y],
				[cr.x0 + tw / 2, cr.y1 + h / 2 + .15],
				[cr.x1 - tw / 2, cr.y0 - h / 2 - .15]
			];
			if (self && self.x1 - self.x0 > tw + 1 && self.y1 - self.y0 > h + 1) cands.push([c.x, c.y]);
			for (const [x, y] of cands) {
				const r = {
					x0: x - tw / 2 - .1,
					y0: y - h / 2 - .1,
					x1: x + tw / 2 + .1,
					y1: y + h / 2 + .1
				};
				const isInsideBody = x === c.x && y === c.y;
				if (!inside(r)) continue;
				if (isInsideBody ? padRects.some((p) => over(r, p)) || used.some((u) => over(r, u)) : clash(r, self)) continue;
				used.push(r);
				texts.push({
					text: c.ref,
					x,
					y,
					h,
					ref: c.ref
				});
				return;
			}
		}
	});
	for (const lb of board.design.labels ?? []) {
		const c = board.comps.find((k) => k.ref === lb.ref);
		if (!c || !lb.text) continue;
		const text = lb.text.slice(0, 14);
		const own = bodyOf.get(c.ref);
		for (const h of [.8, .65]) {
			const tw = textWidth(text, h);
			const cands = [];
			if (lb.pin) {
				const id = resolvePin(c.fp, lb.pin) ?? lb.pin;
				const p = board.pads.find((q) => q.ref === c.ref && q.pin === id);
				if (!p) break;
				const rx = Math.max(p.x + p.w / 2, own?.x1 ?? 0) + .3 + tw / 2;
				const lx = Math.min(p.x - p.w / 2, own?.x0 ?? 1e9) - .3 - tw / 2;
				const ty = p.y + p.h / 2 + .35 + h / 2, by = p.y - p.h / 2 - .35 - h / 2;
				const outward = p.x >= c.x ? [rx, lx] : [lx, rx];
				for (const x of outward) cands.push([x, p.y]);
				cands.push([p.x, ty], [p.x, by]);
			} else {
				const cr = courtyardRect(c.fp, c.x, c.y, c.rot);
				cands.push([c.x, cr.y0 - h / 2 - .3 - 1.2], [c.x, cr.y1 + h / 2 + .3 + 1.2], [cr.x1 + tw / 2 + .3, c.y], [cr.x0 - tw / 2 - .3, c.y]);
			}
			let done = false;
			for (const [x, y] of cands) {
				const r = {
					x0: x - tw / 2 - .1,
					y0: y - h / 2 - .1,
					x1: x + tw / 2 + .1,
					y1: y + h / 2 + .1
				};
				if (!inside(r)) continue;
				if (padRects.some((q) => over(r, q)) || used.some((u) => over(r, u)) || bodies.some((b) => b !== own && over(r, b))) continue;
				used.push(r);
				texts.push({
					text,
					x,
					y,
					h,
					ref: "label"
				});
				done = true;
				break;
			}
			if (done) break;
		}
	}
	const title = board.design.name.slice(0, 32);
	for (const h of [1.2, 1]) {
		const tw = textWidth(title, h);
		let placed = false;
		for (let y = 1.5; y < board.height - 1.5 && !placed; y += .5) for (let x = tw / 2 + 1.5; x < board.width - tw / 2 - 1.5; x += .5) {
			const r = {
				x0: x - tw / 2 - .3,
				y0: y - h / 2 - .3,
				x1: x + tw / 2 + .3,
				y1: y + h / 2 + .3
			};
			if (padRects.some((p) => over(r, p)) || used.some((u) => over(r, u)) || bodies.some((b) => over(r, b))) continue;
			if (board.tracks.length === 0 && board.comps.some((c) => over(r, courtyardRect(c.fp, c.x, c.y, c.rot)))) continue;
			used.push(r);
			texts.push({
				text: title,
				x,
				y,
				h,
				ref: ""
			});
			placed = true;
			break;
		}
		if (placed) break;
	}
	for (const t of texts) for (const pts of textStrokes(t.text, t.x, t.y, t.h)) lines.push({
		pts,
		w: t.h >= 1 ? .15 : .13
	});
	return {
		lines,
		texts
	};
}
const over = (a, b) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;
// src/gerber.ts
const fmt = (v) => Math.round(v * 1e6).toString();
var GerberWriter = class GerberWriter {
	fileFunction;
	polarityAttr;
	date;
	aps = /* @__PURE__ */ new Map();
	body = [];
	cur = -1;
	constructor(fileFunction, polarityAttr = "Positive", date = /* @__PURE__ */ new Date()) {
		this.fileFunction = fileFunction;
		this.polarityAttr = polarityAttr;
		this.date = date;
	}
	ap(def) {
		let d = this.aps.get(def);
		if (d === void 0) {
			d = 10 + this.aps.size;
			this.aps.set(def, d);
		}
		if (this.cur !== d) {
			this.body.push(`D${d}*`);
			this.cur = d;
		}
		return d;
	}
	static circle(d) {
		return `C,${d.toFixed(4)}`;
	}
	polarity(p) {
		this.body.push(`%LP${p}*%`);
	}
	flashPad(x, y, w, h, shape) {
		const def = shape === "circle" ? GerberWriter.circle(Math.max(w, h)) : shape === "oval" ? Math.abs(w - h) < 1e-6 ? GerberWriter.circle(w) : `O,${w.toFixed(4)}X${h.toFixed(4)}` : `R,${w.toFixed(4)}X${h.toFixed(4)}`;
		this.ap(def);
		this.body.push(`X${fmt(x)}Y${fmt(y)}D03*`);
	}
	polyline(pts, width) {
		if (pts.length < 2) {
			if (pts.length === 1) {
				this.ap(GerberWriter.circle(width));
				this.body.push(`X${fmt(pts[0][0])}Y${fmt(pts[0][1])}D03*`);
			}
			return;
		}
		this.ap(GerberWriter.circle(width));
		this.body.push(`X${fmt(pts[0][0])}Y${fmt(pts[0][1])}D02*`);
		for (let i = 1; i < pts.length; i++) this.body.push(`X${fmt(pts[i][0])}Y${fmt(pts[i][1])}D01*`);
	}
	region(pts) {
		if (pts.length < 3) return;
		this.body.push("G36*");
		this.body.push(`X${fmt(pts[0][0])}Y${fmt(pts[0][1])}D02*`);
		for (let i = 1; i < pts.length; i++) this.body.push(`X${fmt(pts[i][0])}Y${fmt(pts[i][1])}D01*`);
		this.body.push(`X${fmt(pts[0][0])}Y${fmt(pts[0][1])}D01*`);
		this.body.push("G37*");
	}
	toString() {
		const head = [
			"%TF.GenerationSoftware,PCBx2energy,TextToPCB,0.1*%",
			`%TF.CreationDate,${this.date.toISOString().replace(/\.\d+Z$/, "+00:00")}*%`,
			"%TF.SameCoordinates,Original*%",
			`%TF.FileFunction,${this.fileFunction}*%`,
			`%TF.FilePolarity,${this.polarityAttr}*%`,
			"%FSLAX46Y46*%",
			"%MOMM*%",
			"%LPD*%",
			"G01*",
			"G75*"
		];
		for (const [def, d] of this.aps) head.push(`%ADD${d}${def}*%`);
		return [
			...head,
			...this.body,
			"M02*",
			""
		].join("\n");
	}
};
function roundedRect(x0, y0, x1, y1, r, seg = 10) {
	const pts = [];
	r = Math.max(0, Math.min(r, (x1 - x0) / 2, (y1 - y0) / 2));
	if (r < 1e-6) return [
		[x0, y0],
		[x1, y0],
		[x1, y1],
		[x0, y1]
	];
	const corners = [
		[
			x1 - r,
			y0 + r,
			-90
		],
		[
			x1 - r,
			y1 - r,
			0
		],
		[
			x0 + r,
			y1 - r,
			90
		],
		[
			x0 + r,
			y0 + r,
			180
		]
	];
	for (const [cx, cy, a0] of corners) for (let i = 0; i <= seg; i++) {
		const a = (a0 + 90 * i / seg) * Math.PI / 180;
		pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
	}
	return pts;
}
const MASK_EXP = .05;
function copper(board, layer, date) {
	const NL = board.layers;
	const gw = new GerberWriter(layer === 0 ? "Copper,L1,Top" : layer === NL - 1 ? `Copper,L${NL},Bot` : `Copper,L${layer + 1},Inr`, "Positive", date);
	const s = board.settings;
	const fillNet = fillNetOf(board, layer);
	if (fillNet >= 0) {
		const e = s.edgeClearance;
		gw.region(roundedRect(e, e, board.width - e, board.height - e, Math.max(0, board.cornerRadius - e)));
		gw.polarity("C");
		const pc = pourClearance(board);
		for (const p of board.pads) {
			if (p.type === "npth") {
				gw.flashPad(p.x, p.y, (p.drill ?? p.w) + 2 * pc, (p.drill ?? p.w) + 2 * pc, "circle");
				continue;
			}
			if (!padOnLayer(p, layer) || p.net === fillNet) continue;
			gw.flashPad(p.x, p.y, p.w + 2 * pc, p.h + 2 * pc, p.shape === "rect" ? "rect" : p.shape);
		}
		for (const t of board.tracks) if (t.layer === layer && t.net !== fillNet) gw.polyline(t.pts, t.width + 2 * pc);
		for (const v of board.vias) if (v.net !== fillNet) gw.flashPad(v.x, v.y, v.d + 2 * pc, v.d + 2 * pc, "circle");
		for (const k of board.keepouts) gw.region([
			[k.x0, k.y0],
			[k.x1, k.y0],
			[k.x1, k.y1],
			[k.x0, k.y1]
		]);
		gw.polarity("D");
	}
	for (const p of board.pads) if (padOnLayer(p, layer)) gw.flashPad(p.x, p.y, p.w, p.h, p.shape);
	for (const t of board.tracks) if (t.layer === layer) gw.polyline(t.pts, t.width);
	for (const v of board.vias) gw.flashPad(v.x, v.y, v.d, v.d, "circle");
	return gw.toString();
}
const pourClearance = (b) => Math.max(b.settings.clearance + .1, .3);
function mask(board, layer, date) {
	const gw = new GerberWriter(layer === 0 ? "Soldermask,Top" : "Soldermask,Bot", "Negative", date);
	for (const p of board.pads) {
		if (p.type === "npth") {
			const d = (p.drill ?? p.w) + 2 * MASK_EXP;
			gw.flashPad(p.x, p.y, d, d, "circle");
			continue;
		}
		if (layer === 0 ? !p.top : !p.bottom) continue;
		gw.flashPad(p.x, p.y, p.w + 2 * MASK_EXP, p.h + 2 * MASK_EXP, p.shape);
	}
	return gw.toString();
}
function paste(board, layer, date) {
	const gw = new GerberWriter(layer === 0 ? "Paste,Top" : "Paste,Bot", "Positive", date);
	if (layer === 0) {
		for (const p of board.pads) if (p.type === "smd") {
			const big = p.w * p.h > 9;
			gw.flashPad(p.x, p.y, big ? p.w * .8 : p.w, big ? p.h * .8 : p.h, p.shape);
		}
	}
	return gw.toString();
}
function silkLayer(silk, layer, date) {
	const gw = new GerberWriter(layer === 0 ? "Legend,Top" : "Legend,Bot", "Positive", date);
	if (silk && layer === 0) for (const l of silk.lines) gw.polyline(l.pts, l.w);
	return gw.toString();
}
function outline(board, date) {
	const gw = new GerberWriter("Profile,NP", "Positive", date);
	const pts = roundedRect(0, 0, board.width, board.height, board.cornerRadius, 16);
	gw.polyline([...pts, pts[0]], .1);
	return gw.toString();
}
const dfmt = (v) => v.toFixed(4);
function excellon(board, which, date = /* @__PURE__ */ new Date()) {
	const holes = [];
	for (const p of board.pads) {
		const plated = p.type === "tht";
		const np = p.type === "npth";
		if (!plated && !np) continue;
		if (which === "PTH" && !plated) continue;
		if (which === "NPTH" && !np) continue;
		if (p.slot) {
			const d = Math.min(p.slot.w, p.slot.h);
			const half = (Math.max(p.slot.w, p.slot.h) - d) / 2;
			const horiz = p.slot.w > p.slot.h;
			holes.push({
				x: p.x,
				y: p.y,
				d,
				slot: horiz ? {
					x0: p.x - half,
					y0: p.y,
					x1: p.x + half,
					y1: p.y
				} : {
					x0: p.x,
					y0: p.y - half,
					x1: p.x,
					y1: p.y + half
				}
			});
		} else holes.push({
			x: p.x,
			y: p.y,
			d: p.drill ?? p.w
		});
	}
	if (which !== "NPTH") for (const v of board.vias) holes.push({
		x: v.x,
		y: v.y,
		d: v.drill
	});
	const tools = [...new Set(holes.map((h) => h.d.toFixed(3)))].sort((a, b) => +a - +b);
	const fn = which === "PTH" ? "Plated,1,2,PTH" : which === "NPTH" ? "NonPlated,1,2,NPTH" : "MixedPlating,1,2";
	const out = [
		"M48",
		`; DRILL file {PCBx2energy 0.1} date ${date.toISOString()}`,
		"; FORMAT={-:-/ absolute / metric / decimal}",
		`; #@! TF.FileFunction,${fn}`,
		"FMAT,2",
		"METRIC"
	];
	tools.forEach((t, i) => out.push(`T${i + 1}C${t}`));
	out.push("%", "G05");
	tools.forEach((t, i) => {
		out.push(`T${i + 1}`);
		for (const h of holes) {
			if (h.d.toFixed(3) !== t) continue;
			if (h.slot) out.push(`X${dfmt(h.slot.x0)}Y${dfmt(h.slot.y0)}G85X${dfmt(h.slot.x1)}Y${dfmt(h.slot.y1)}`);
			else out.push(`X${dfmt(h.x)}Y${dfmt(h.y)}`);
		}
	});
	out.push("M30", "");
	return out.join("\n");
}
function buildLayers(board, date = /* @__PURE__ */ new Date()) {
	const silk = buildSilk(board);
	return {
		inner: Array.from({ length: board.layers - 2 }, (_, i) => copper(board, i + 1, date)),
		F_Cu: copper(board, 0, date),
		B_Cu: copper(board, board.layers - 1, date),
		F_Mask: mask(board, 0, date),
		B_Mask: mask(board, 1, date),
		F_Silk: silkLayer(silk, 0, date),
		B_Silk: silkLayer(null, 1, date),
		F_Paste: paste(board, 0, date),
		B_Paste: paste(board, 1, date),
		Edge_Cuts: outline(board, date),
		PTH: excellon(board, "PTH", date),
		NPTH: excellon(board, "NPTH", date)
	};
}
// src/export.ts
const FABS = {
	jlcpcb: {
		id: "jlcpcb",
		name: "JLCPCB",
		url: "https://cart.jlcpcb.com/quote",
		assembly: true,
		defaultMask: "#1f7a3a",
		maskName: "Green",
		notes: [
			"Upload the *_gerbers_JLCPCB.zip on the quote page (detected automatically).",
			"For SMT assembly, enable \"PCB Assembly\" and upload BOM_JLCPCB.csv and CPL_JLCPCB.csv.",
			"Rotations in the CPL already include the common JLCPCB corrections; still check the 3D preview on the JLCPCB site before ordering.",
			"Parts without an LCSC number will be reported as missing - pick them in the JLCPCB part matcher."
		]
	},
	pcbway: {
		id: "pcbway",
		name: "PCBWay",
		url: "https://www.pcbway.com/QuickOrderOnline.aspx",
		assembly: true,
		defaultMask: "#1f7a3a",
		maskName: "Green",
		notes: [
			"Upload *_gerbers_PCBWay.zip under \"Quick-order PCB\".",
			"For assembly (\"PCB Assembly\" service) attach BOM_PCBWay.csv and Centroid_PCBWay.csv.",
			"PCBWay sources parts by Manufacturer + MPN; fill these columns for best results."
		]
	},
	oshpark: {
		id: "oshpark",
		name: "OSH Park",
		url: "https://oshpark.com/",
		assembly: false,
		defaultMask: "#5b2a86",
		maskName: "Purple (After Dark / standard)",
		notes: [
			"Upload *_gerbers_OSHPark.zip directly at oshpark.com.",
			"OSH Park uses a single drill file (.XLN); non-plated holes in it will be plated.",
			"OSH Park does not assemble boards: BOM.csv and PnP.csv are provided for hand assembly or a third-party assembler."
		]
	}
};
const csvCell = (v) => {
	const s = String(v ?? "");
	return /[",\n]/.test(s) ? `"${s.replace(/"/g, "\"\"")}"` : s;
};
const csv = (rows) => rows.map((r) => r.map(csvCell).join(",")).join("\r\n") + "\r\n";
const mm = (v) => v.toFixed(4);
const safeName = (s) => (s || "board").replace(/[^A-Za-z0-9_-]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 40) || "board";
function assemblable(c) {
	return c.fp.body.kind !== "hole";
}
function bomLines(board) {
	const m = /* @__PURE__ */ new Map();
	for (const c of board.comps) {
		if (!assemblable(c)) continue;
		const key = [
			c.comp.value,
			c.fp.id,
			c.comp.lcsc,
			c.comp.mpn
		].join("|");
		const l = m.get(key);
		if (l) l.refs.push(c.ref);
		else m.set(key, {
			refs: [c.ref],
			comp: c.comp,
			fp: c.fp
		});
	}
	const natural = (a, b) => a.localeCompare(b, void 0, { numeric: true });
	const lines = [...m.values()];
	lines.forEach((l) => l.refs.sort(natural));
	return lines.sort((a, b) => natural(a.refs[0], b.refs[0]));
}
const jlcRot = (c) => ((c.rot + (c.fp.jlcRotation ?? 0)) % 360 + 360) % 360;
function makeBom(board, fab) {
	const lines = bomLines(board);
	if (fab === "jlcpcb") return {
		name: "BOM_JLCPCB.csv",
		mime: "text/csv",
		content: csv([[
			"Comment",
			"Designator",
			"Footprint",
			"LCSC Part #"
		], ...lines.map((l) => [
			l.comp.value,
			l.refs.join(","),
			l.fp.id,
			l.comp.lcsc
		])])
	};
	if (fab === "pcbway") return {
		name: "BOM_PCBWay.csv",
		mime: "text/csv",
		content: csv([[
			"Item #",
			"Designator",
			"Qty",
			"Manufacturer",
			"Mfg Part #",
			"Description / Value",
			"Package/Footprint",
			"Type",
			"Your Instructions / Notes"
		], ...lines.map((l, i) => [
			i + 1,
			l.refs.join(","),
			l.refs.length,
			l.comp.manufacturer,
			l.comp.mpn,
			`${l.comp.value}${l.comp.description ? ` - ${l.comp.description}` : ""}`,
			l.fp.id,
			l.fp.mount === "smd" ? "SMD" : "THT",
			l.comp.lcsc ? `LCSC ${l.comp.lcsc}` : ""
		])])
	};
	return {
		name: "BOM.csv",
		mime: "text/csv",
		content: csv([[
			"Reference",
			"Qty",
			"Value",
			"Footprint",
			"Manufacturer",
			"MPN",
			"LCSC",
			"Description"
		], ...lines.map((l) => [
			l.refs.join(","),
			l.refs.length,
			l.comp.value,
			l.fp.id,
			l.comp.manufacturer,
			l.comp.mpn,
			l.comp.lcsc,
			l.comp.description
		])])
	};
}
function makePnp(board, fab) {
	const comps = board.comps.filter(assemblable).sort((a, b) => a.ref.localeCompare(b.ref, void 0, { numeric: true }));
	if (fab === "jlcpcb") return {
		name: "CPL_JLCPCB.csv",
		mime: "text/csv",
		content: csv([[
			"Designator",
			"Mid X",
			"Mid Y",
			"Layer",
			"Rotation"
		], ...comps.map((c) => [
			c.ref,
			`${mm(c.x)}mm`,
			`${mm(c.y)}mm`,
			"Top",
			jlcRot(c)
		])])
	};
	if (fab === "pcbway") return {
		name: "Centroid_PCBWay.csv",
		mime: "text/csv",
		content: csv([[
			"Designator",
			"Footprint",
			"Mid X",
			"Mid Y",
			"Ref X",
			"Ref Y",
			"Pad X",
			"Pad Y",
			"Layer",
			"Rotation",
			"Comment"
		], ...comps.map((c) => {
			const p1 = board.pads.find((p) => p.ref === c.ref && p.type !== "npth");
			return [
				c.ref,
				c.fp.id,
				`${mm(c.x)}mm`,
				`${mm(c.y)}mm`,
				`${mm(c.x)}mm`,
				`${mm(c.y)}mm`,
				`${mm(p1?.x ?? c.x)}mm`,
				`${mm(p1?.y ?? c.y)}mm`,
				"T",
				c.rot,
				c.comp.value
			];
		})])
	};
	return {
		name: "PnP.csv",
		mime: "text/csv",
		content: csv([[
			"Ref",
			"Val",
			"Package",
			"PosX",
			"PosY",
			"Rot",
			"Side"
		], ...comps.map((c) => [
			c.ref,
			c.comp.value,
			c.fp.id,
			mm(c.x),
			mm(c.y),
			c.rot.toFixed(1),
			"top"
		])])
	};
}
function gerberFiles(board, fab, date = /* @__PURE__ */ new Date()) {
	const L = buildLayers(board, date);
	const n = safeName(board.design.name);
	const t = "application/vnd.gerber";
	const files = [
		{
			name: `${n}.GTL`,
			content: L.F_Cu,
			mime: t
		},
		...L.inner.map((c, i) => ({
			name: `${n}.${fab === "oshpark" ? `G${i + 2}L` : `G${i + 1}`}`,
			content: c,
			mime: t
		})),
		{
			name: `${n}.GBL`,
			content: L.B_Cu,
			mime: t
		},
		{
			name: `${n}.GTS`,
			content: L.F_Mask,
			mime: t
		},
		{
			name: `${n}.GBS`,
			content: L.B_Mask,
			mime: t
		},
		{
			name: `${n}.GTO`,
			content: L.F_Silk,
			mime: t
		},
		{
			name: `${n}.GBO`,
			content: L.B_Silk,
			mime: t
		},
		{
			name: `${n}.GTP`,
			content: L.F_Paste,
			mime: t
		},
		{
			name: `${n}.GKO`,
			content: L.Edge_Cuts,
			mime: t
		}
	];
	if (fab === "oshpark") files.push({
		name: `${n}.XLN`,
		content: excellon(board, "ALL", date),
		mime: "text/plain"
	});
	else {
		files.push({
			name: `${n}-PTH.drl`,
			content: L.PTH,
			mime: "text/plain"
		});
		if (board.pads.some((p) => p.type === "npth")) files.push({
			name: `${n}-NPTH.drl`,
			content: L.NPTH,
			mime: "text/plain"
		});
		files.push({
			name: `${n}.GBP`,
			content: L.B_Paste,
			mime: t
		});
	}
	return files;
}
function fabReadme(board, fab) {
	const f = FABS[fab];
	const s = board.settings;
	const minHole = Math.min(...board.pads.filter((p) => p.drill).map((p) => p.drill), ...board.vias.map((v) => v.drill), 99);
	return [
		`${board.design.name} - fabrication package for ${f.name}`,
		`Generated by PCBx2energy on ${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}`,
		"",
		"Board parameters",
		`  Layers:            ${board.layers} (${board.stack.join("")})`,
		`  Dimensions:        ${board.width.toFixed(1)} x ${board.height.toFixed(1)} mm`,
		`  Thickness:         ${s.thickness} mm`,
		`  Min track/space:   ${Math.min(s.trackWidth, s.powerTrackWidth)} / ${s.clearance} mm`,
		`  Min hole:          ${minHole.toFixed(2)} mm`,
		`  Surface finish:    ${s.finish}`,
		`  Copper weight:     1 oz`,
		`  Components:        ${board.comps.length} (${board.comps.filter((c) => c.fp.mount === "smd").length} SMD, top side only)`,
		`  Unrouted:          ${board.unrouted.length}`,
		"",
		"Files",
		`  .GTL top copper  .GBL bottom copper  ${board.layers > 2 ? fab === "oshpark" ? ".G2L/.G3L inner copper  " : ".G1-.G" + (board.layers - 2) + " inner copper  " : ""}.GTS/.GBS solder mask  .GTO/.GBO silkscreen`,
		"  .GTP/.GBP paste  .GKO board outline  .drl/.XLN Excellon drill (metric, decimal)",
		"",
		"Ordering notes",
		...f.notes.map((n) => `  - ${n}`),
		...fab === "oshpark" && board.layers > 4 ? [`  - WARNING: OSH Park only makes 2- and 4-layer boards; this design has ${board.layers} layers. Use JLCPCB or PCBWay.`] : [],
		...fab === "jlcpcb" && board.layers > 2 ? [`  - Select "${board.layers} layers" on the JLCPCB quote page (impedance-controlled stack-ups are priced separately).`] : [],
		""
	].join("\n");
}
async function zipFiles(files) {
	const z = new import_lib.default();
	const date = /* @__PURE__ */ new Date();
	for (const f of files) z.file(f.name, f.content, { date });
	return z.generateAsync({
		type: "uint8array",
		compression: "DEFLATE",
		compressionOptions: { level: 6 }
	});
}
async function buildFabPackage(board, fab) {
	const n = safeName(board.design.name);
	const label = {
		jlcpcb: "JLCPCB",
		pcbway: "PCBWay",
		oshpark: "OSHPark"
	}[fab];
	const readme = {
		name: "README_fab.txt",
		content: fabReadme(board, fab),
		mime: "text/plain"
	};
	const gerbers = gerberFiles(board, fab);
	const gerberZip = {
		name: `${n}_gerbers_${label}.zip`,
		content: await zipFiles([...gerbers, readme]),
		mime: "application/zip"
	};
	const bom = makeBom(board, fab);
	const pnp = makePnp(board, fab);
	const design = {
		name: `${n}.design.json`,
		content: JSON.stringify(board.design, null, 2),
		mime: "application/json"
	};
	return {
		gerberZip,
		bom,
		pnp,
		readme,
		all: {
			name: `${n}_${label}_all.zip`,
			content: await zipFiles([
				gerberZip,
				bom,
				pnp,
				readme,
				design
			]),
			mime: "application/zip"
		}
	};
}
// src/pipeline.ts
/**
* Place and route. When the layer count is automatic (settings.layers = 0) the pipeline starts at the layer
* count the design asks for (design.board.layers, default 2) and adds layers (4, 6, 8, 10) before it grows the board.
*/
function runPipeline(design, settings, progress, startScale = 1) {
	const auto = !(design.board.width > 0 && design.board.height > 0);
	const autoLayers = !settings.layers;
	const first = normalizeLayers(settings.layers || design.board.layers || 2);
	const counts = autoLayers ? LAYER_COUNTS.filter((n) => n >= first) : [first];
	const scales = auto ? [
		startScale,
		startScale * 1.2,
		startScale * 1.45
	] : [1];
	const t0 = Date.now();
	let best = null;
	outer: for (let i = 0; i < scales.length; i++) for (const layers of counts) {
		progress?.(0, `${i === 0 ? "Placing" : `Re-placing (attempt ${i + 1})`} on ${layers} layers`);
		const board = buildBoard(design, settings, scales[i], layers);
		const r = route(board, (f, m) => progress?.(f, m));
		board.tracks = r.tracks;
		board.vias = r.vias;
		board.unrouted = r.unrouted;
		board.pourNet = r.pourNet;
		board.routeLog = r.log;
		if (!best || board.unrouted.length < best.unrouted.length) best = board;
		if (board.unrouted.length === 0) break outer;
		if (Date.now() - t0 > 75e3) break outer;
	}
	return best;
}
/** Run the whole place+route+DRC+LVS flow `runs` times, growing auto-sized boards when a run is not clean. Keeps the best board. */
function runDrcRuns(design, settings, runs = 5, progress, onRun) {
	let scale = 1;
	let best = null;
	const log = [];
	for (let run = 1; run <= runs; run++) {
		const t0 = Date.now();
		const board = runPipeline(design, settings, (f, m) => progress?.((run - 1 + f) / runs, `DRC run ${run}/${runs}: ${m}`), scale);
		const issues = runDrc(board).filter((i) => i.kind !== "warning");
		const rec = {
			run,
			errors: issues.length,
			boardSize: `${board.width.toFixed(0)}×${board.height.toFixed(0)} mm`,
			ms: Date.now() - t0,
			messages: issues.slice(0, 6).map((i) => i.msg)
		};
		log.push(rec);
		onRun?.(rec);
		if (!best || issues.length < best.issues.length) best = {
			board,
			issues
		};
		if (issues.length && !(design.board.width > 0 && design.board.height > 0)) scale *= 1.12;
	}
	return {
		board: best.board,
		runs: log,
		issues: best.issues
	};
}
// src/sim.ts
const STATUS_RANK = {
	off: 0,
	ok: 1,
	warm: 2,
	hot: 3,
	overstress: 4,
	failed: 5,
	burst: 6
};
const GMIN = 1e-9;
const RSRC = .05;
const VT = .02585;
function parseOhms(v) {
	const m = v.trim().match(/^(\d+(?:\.\d+)?)\s*([kKmMrRΩ]?)/);
	if (!m) return NaN;
	const x = parseFloat(m[1]);
	const u = m[2];
	return u === "k" || u === "K" ? x * 1e3 : u === "M" ? x * 1e6 : x;
}
const R_RATING = {
	R_0402: .0625,
	R_0603: .1,
	R_0805: .125,
	R_1206: .25
};
const R_THETA = {
	R_0402: 800,
	R_0603: 500,
	R_0805: 400,
	R_1206: 250
};
const C_VMAX = {
	C_0402: 16,
	C_0603: 25,
	C_0805: 25,
	C_1206: 50
};
const LED_VF = {
	red: 2,
	green: 2.2,
	yellow: 2.1,
	blue: 3,
	white: 3,
	orange: 2
};
function icSpec(c) {
	const t = `${c.comp.value} ${c.comp.mpn} ${c.fp.id}`.toUpperCase();
	const th = (def) => def;
	if (/ESP32/.test(t)) return {
		name: "ESP32 module",
		iA: .16,
		vMin: 3,
		vMax: 3.6,
		vAbs: 3.6,
		maxT: 85,
		theta: th(35)
	};
	if (/ATMEGA|328/.test(t)) return {
		name: "ATmega328P",
		iA: .012,
		vMin: 2.7,
		vMax: 5.5,
		vAbs: 6,
		maxT: 105,
		theta: th(60)
	};
	if (/STM32/.test(t)) return {
		name: "STM32F1",
		iA: .04,
		vMin: 2,
		vMax: 3.6,
		vAbs: 4,
		maxT: 105,
		theta: th(65)
	};
	if (/NE555|555/.test(t)) return {
		name: "NE555",
		iA: .01,
		vMin: 4.5,
		vMax: 16,
		vAbs: 18,
		maxT: 70,
		theta: th(150)
	};
	if (/CH340/.test(t)) return {
		name: "CH340C",
		iA: .012,
		vMin: 3.3,
		vMax: 5.3,
		vAbs: 6,
		maxT: 85,
		theta: th(110)
	};
	return {
		name: "unknown IC",
		iA: .01,
		vMin: 1.8,
		vMax: 5.5,
		vAbs: 6,
		maxT: 85,
		theta: th(110)
	};
}
function regSpec(c) {
	const t = `${c.comp.value} ${c.comp.mpn}`.toUpperCase();
	const num = (def) => {
		const m = t.match(/(\d\.\d)\b/);
		return m ? parseFloat(m[1]) : def;
	};
	if (/AMS1117|LM1117|LD1117|AP1117/.test(t)) return {
		kind: "ams1117",
		vout: num(3.3),
		dropout: 1.1,
		iq: .005,
		iMax: 1,
		vinAbs: 15,
		theta: 60,
		maxT: 125,
		pin: {
			in: "VIN",
			out: "VOUT",
			gnd: "GND"
		}
	};
	if (/AP2112|XC6206|ME6211|RT9013|HT7333|LP2985|MCP1700/.test(t)) return {
		kind: "ldo",
		vout: num(3.3),
		dropout: .3,
		iq: 6e-5,
		iMax: .6,
		vinAbs: 6,
		theta: 200,
		maxT: 125,
		pin: {
			in: "1",
			out: "5",
			gnd: "2",
			en: "3"
		}
	};
	const m = t.match(/78(\d\d)|LM78(\d\d)/);
	if (m && /TO-220/.test(c.fp.id)) return {
		kind: "lm78",
		vout: parseInt(m[1] ?? m[2], 10),
		dropout: 2,
		iq: .005,
		iMax: 1.5,
		vinAbs: 35,
		theta: 62,
		maxT: 125,
		pin: {
			in: "1",
			out: "3",
			gnd: "2"
		}
	};
	return null;
}
const diodeSpec = (c) => {
	const t = `${c.comp.value} ${c.comp.mpn}`.toUpperCase();
	const schottky = /SS\d|B5819|SK\d|SB\d|SCHOTTKY|1N581/.test(t);
	const sma = c.fp.id === "D_SMA";
	return {
		vf: schottky ? .38 : .72,
		n: schottky ? 1.05 : 1.8,
		iRated: /5819/.test(t) ? 1 : sma ? 3 : .3,
		vrMax: schottky ? 40 : 75,
		theta: sma ? 60 : 300
	};
};
function solveLinear(A, b) {
	const n = b.length;
	const M = A.map((r, i) => [...r, b[i]]);
	for (let c = 0; c < n; c++) {
		let p = c;
		for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
		if (Math.abs(M[p][c]) < 1e-18) return null;
		[M[c], M[p]] = [M[p], M[c]];
		for (let r = c + 1; r < n; r++) {
			const f = M[r][c] / M[c][c];
			if (f === 0) continue;
			for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k];
		}
	}
	const x = new Array(n).fill(0);
	for (let r = n - 1; r >= 0; r--) {
		let s = M[r][n];
		for (let k = r + 1; k < n; k++) s -= M[r][k] * x[k];
		x[r] = s / M[r][r];
	}
	return x;
}
function simulate(board, input) {
	const empty = (error) => ({
		ok: false,
		error,
		netV: {},
		comps: [],
		tracks: [],
		sources: [],
		heat: {
			nx: 1,
			ny: 1,
			cell: 1,
			T: /* @__PURE__ */ new Float32Array(1),
			max: input.ambientC,
			min: input.ambientC
		},
		totalW: 0,
		boardRiseC: 0,
		maxBoardC: input.ambientC,
		events: [],
		cascadeRounds: 0
	});
	const nets = board.nets;
	const gnd = nets.findIndex((n) => n.isGround);
	if (gnd < 0) return empty("The design has no ground net (name it \"GND\").");
	const n = nets.length;
	const netByName = new Map(nets.map((x, i) => [x.name.toLowerCase(), i]));
	const padNet = (ref, pin) => {
		const c = board.comps.find((q) => q.ref === ref);
		const id = c ? resolvePin(c.fp, pin) ?? pin : pin;
		const p = board.pads.find((q) => q.ref === ref && q.pin === id && q.net >= 0);
		return p ? p.net : -1;
	};
	const srcs = input.sources.filter((s) => s.enabled).map((s) => {
		const t = s.target.trim();
		let net = netByName.get(t.toLowerCase()) ?? -1;
		let pin;
		const m = t.match(/^([^.\s(]+)\.([^\s(]+)/);
		if (net < 0 && m) {
			net = padNet(m[1], m[2]);
			pin = `${m[1]}.${m[2]}`;
		}
		return {
			s,
			net,
			pin
		};
	});
	const bad = srcs.find((x) => x.net < 0);
	if (bad) return empty(`Power source target "${bad.s.target}" is not a net or pin of this design.`);
	if (!srcs.length) return empty("Add at least one enabled power source.");
	const comps = board.comps.filter((c) => c.fp.body.kind !== "hole");
	const events = [];
	let dead = /* @__PURE__ */ new Map();
	let solved = null;
	let rounds = 0;
	let results = [];
	function solve(dead, limited = /* @__PURE__ */ new Set()) {
		let V = new Array(n).fill(0);
		const fet = /* @__PURE__ */ new Map();
		const regState = /* @__PURE__ */ new Map();
		const icI = /* @__PURE__ */ new Map();
		let converged = false, it = 0;
		for (; it < 120; it++) {
			const G = Array.from({ length: n }, () => new Array(n).fill(0));
			const b = new Array(n).fill(0);
			const g2 = (a, c, g) => {
				if (a < 0 || c < 0) return;
				G[a][a] += g;
				G[c][c] += g;
				G[a][c] -= g;
				G[c][a] -= g;
			};
			const inj = (a, i) => {
				if (a >= 0) b[a] += i;
			};
			for (let i = 0; i < n; i++) G[i][i] += GMIN;
			for (const { s, net } of srcs) if (limited.has(s.id)) {
				inj(net, s.limitA);
				G[net][net] += 1e-6;
			} else {
				G[net][net] += 1 / RSRC;
				b[net] += s.volts / RSRC;
			}
			for (const c of comps) {
				const ref = c.ref, id = c.fp.id, mode = dead.get(ref);
				const pn = (pin) => padNet(ref, pin);
				if (/^R_/.test(id)) {
					const r = Math.max(.001, parseOhms(c.comp.value) || 1e9);
					if (mode === "open") continue;
					g2(pn("1"), pn("2"), 1 / r);
				} else if (/^L_/.test(id)) {
					if (mode !== "open") g2(pn("1"), pn("2"), 1 / .08);
				} else if (/^F_/.test(id)) {
					if (mode !== "open") g2(pn("1"), pn("2"), 10);
				} else if (/^SW_/.test(id)) g2(pn("1"), pn("2"), input.closedSwitches.includes(ref) ? 20 : GMIN);
				else if (/^C_/.test(id) && mode === "short") g2(pn("1"), pn("2"), 20);
				else if (/^CP_/.test(id) && mode === "short") g2(pn("1"), pn("2"), 5);
				else if (/^(LED_|D_)/.test(id)) {
					if (mode === "open") continue;
					const a = pn("A"), k = pn("K");
					if (a < 0 || k < 0) continue;
					let vf, nn;
					if (/^LED_/.test(id)) {
						vf = LED_VF[c.comp.value.toLowerCase()] ?? LED_VF[(c.comp.description.match(/red|green|blue|yellow|white|orange/i) ?? ["red"])[0].toLowerCase()] ?? 2;
						nn = 2;
					} else {
						const d = diodeSpec(c);
						vf = d.vf;
						nn = d.n;
					}
					const is = .01 / Math.exp(vf / (nn * VT));
					let vd = V[a] - V[k];
					vd = Math.min(vd, vf + 1.2);
					const e = Math.exp(Math.min(vd / (nn * VT), 60));
					let i = is * (e - 1), gd = is * e / (nn * VT);
					if (vd < -5) {
						i = -1e-6 - (-vd - 5) * .001;
						gd = .001;
					}
					gd = Math.max(gd, GMIN);
					G[a][a] += gd;
					G[k][k] += gd;
					G[a][k] -= gd;
					G[k][a] -= gd;
					const ieq = i - gd * vd;
					b[a] -= ieq;
					b[k] += ieq;
				} else if (id === "SOT-23" && /^Q/.test(ref)) {
					const gt = pn("G"), s = pn("S"), d = pn("D");
					const on = gt >= 0 && s >= 0 ? V[gt] - V[s] > 1.5 : false;
					fet.set(ref, on);
					g2(d, s, on ? 25 : GMIN);
				}
				const reg = regSpec(c);
				if (reg) {
					const vin = V[pn(reg.pin.in)] ?? 0;
					const en = reg.pin.en ? pn(reg.pin.en) : -1;
					const enOff = en >= 0 && V[en] < 1 && reg.kind === "ldo";
					const target = enOff || mode === "open" ? 0 : Math.max(0, Math.min(reg.vout, vin - reg.dropout));
					const out = pn(reg.pin.out), inn = pn(reg.pin.in);
					if (out >= 0 && V[out] <= target + .02) {
						G[out][out] += 1 / RSRC;
						b[out] += target / RSRC;
					}
					const iout = out >= 0 ? Math.max(0, (target - V[out]) / RSRC) : 0;
					const iin = enOff ? 1e-6 : iout + reg.iq;
					regState.set(ref, {
						iin,
						iout,
						vout: target,
						off: enOff
					});
					if (inn >= 0 && mode !== "short") {
						b[inn] -= iout;
						G[inn][inn] += reg.iq / Math.max(reg.vout, 1);
					}
					if (mode === "short" && out >= 0 && inn >= 0) g2(inn, out, 5);
				}
				if ([
					"ic",
					"qfp",
					"qfn",
					"module",
					"dip"
				].includes(c.fp.body.kind) && !reg) {
					const spec = icSpec(c);
					const rail = railOf(c);
					if (rail >= 0 && mode !== "open") {
						const v = Math.max(V[rail], 0);
						const dead_ = mode === "short";
						const i = dead_ ? 0 : spec.iA * Math.min(1, (v / spec.vMin) ** 2);
						icI.set(ref, i);
						b[rail] -= i;
						if (dead_) G[rail][rail] += 2;
					}
				}
			}
			G[gnd] = new Array(n).fill(0);
			for (let r = 0; r < n; r++) G[r][gnd] = 0;
			G[gnd][gnd] = 1;
			b[gnd] = 0;
			const x = solveLinear(G, b);
			if (!x) break;
			let md = 0;
			for (let i = 0; i < n; i++) {
				const step = Math.max(-2, Math.min(2, x[i] - V[i]));
				md = Math.max(md, Math.abs(x[i] - V[i]));
				V[i] += i === gnd ? 0 : step * (it > 30 ? .6 : 1);
			}
			if (md < 1e-7) {
				converged = true;
				break;
			}
		}
		return {
			V,
			src: srcs.map(({ s, net, pin }) => {
				const lim = limited.has(s.id);
				const iA = lim ? s.limitA : (s.volts - V[net]) / RSRC;
				return {
					id: s.id,
					net: nets[net].name,
					volts: s.volts,
					vActual: V[net],
					iA,
					limitA: s.limitA,
					limited: lim,
					pW: V[net] * iA,
					pin
				};
			}),
			ic: icI,
			reg: regState,
			fet,
			iters: it,
			converged
		};
	}
	function railOf(c) {
		const counts = /* @__PURE__ */ new Map();
		for (const p of board.pads) if (p.ref === c.ref && p.net >= 0 && nets[p.net].isPower) counts.set(p.net, (counts.get(p.net) ?? 0) + 1);
		let best = -1, bc = 0;
		for (const [k, v] of counts) if (v > bc) {
			bc = v;
			best = k;
		}
		return best;
	}
	const doSolve = (dead) => {
		const lim = /* @__PURE__ */ new Set();
		let s = solve(dead, lim);
		for (let pass = 0; pass < 3; pass++) {
			let changed = false;
			for (const r of s.src) if (!lim.has(r.id) && r.iA > r.limitA + 1e-9 && r.limitA > 0) {
				lim.add(r.id);
				changed = true;
			}
			if (!changed) break;
			s = solve(dead, lim);
		}
		return s;
	};
	const runAll = () => {
		solved = doSolve(dead);
		results = evaluate(solved);
	};
	function evaluate(S) {
		const out = [];
		const Vn = (net) => net >= 0 ? S.V[net] : 0;
		const planes = board.planes.length;
		const spread = 1 - .1 * Math.min(planes, 3);
		for (const c of comps) {
			const id = c.fp.id, ref = c.ref;
			const pn = (pin) => padNet(ref, pin);
			const r = {
				ref,
				value: c.comp.value,
				fp: id,
				kind: "part",
				vAcross: 0,
				vSupply: 0,
				i: 0,
				p: 0,
				tempC: 0,
				maxTempC: 125,
				status: "ok",
				messages: [],
				x: c.x,
				y: c.y
			};
			let theta = 150, maxP = Infinity;
			const mode = dead.get(ref);
			const bump = (st, msg) => {
				if (STATUS_RANK[st] > STATUS_RANK[r.status]) r.status = st;
				r.messages.push(msg);
			};
			if (/^R_/.test(id)) {
				r.kind = "resistor";
				const R = Math.max(.001, parseOhms(c.comp.value) || 1e9);
				const v = Vn(pn("1")) - Vn(pn("2"));
				r.vAcross = v;
				r.i = mode === "open" ? 0 : v / R;
				r.p = mode === "open" ? 0 : v * v / R;
				theta = (R_THETA[id] ?? 500) * spread;
				maxP = R_RATING[id] ?? .1;
				r.maxTempC = 155;
				if (mode === "open") bump("failed", "Burnt open (failed in the previous round)");
			} else if (/^C_/.test(id)) {
				r.kind = "ceramic capacitor";
				const v = Vn(pn("1")) - Vn(pn("2"));
				r.vAcross = v;
				r.maxTempC = 125;
				const vmax = /100n|0\.1u|1u|10n/i.test(c.comp.value) ? 50 : C_VMAX[id] ?? 25;
				if (mode === "short") {
					r.i = v / .05;
					r.p = v * r.i;
					bump("failed", "Cracked and shorted (failed in the previous round)");
				}
				if (Math.abs(v) > vmax * 1.5) bump("failed", `${v.toFixed(1)} V across a ${vmax} V capacitor - it cracks and fails short`);
				else if (Math.abs(v) > vmax) bump("overstress", `${v.toFixed(1)} V exceeds the ${vmax} V rating`);
				else if (Math.abs(v) > vmax * .8) bump("hot", `${(Math.abs(v) / vmax * 100).toFixed(0)}% of rated voltage (ceramics lose capacitance under DC bias)`);
				theta = 300 * spread;
			} else if (/^CP_/.test(id)) {
				r.kind = "electrolytic capacitor";
				const v = Vn(pn("1")) - Vn(pn("2"));
				r.vAcross = v;
				r.maxTempC = 105;
				const vmax = /47u|100u|220u/i.test(c.comp.value) ? 16 : 25;
				if (v < -1) bump("burst", `Reverse polarity: ${v.toFixed(1)} V across an electrolytic - it vents, swells and BURSTS`);
				if (v > vmax * 1.3) bump("burst", `${v.toFixed(1)} V on a ${vmax} V electrolytic - it vents and bursts`);
				else if (v > vmax) bump("overstress", `${v.toFixed(1)} V exceeds the ${vmax} V rating`);
				else if (v > vmax * .8) bump("hot", "Above 80% of rated voltage - shortened life");
				theta = 120 * spread;
			} else if (/^L_/.test(id)) {
				r.kind = "inductor";
				const v = Vn(pn("1")) - Vn(pn("2"));
				r.vAcross = v;
				r.i = v / .08;
				r.p = v * r.i;
				theta = 120 * spread;
				r.maxTempC = 125;
				const irat = id === "L_1210" ? 2 : .5;
				if (Math.abs(r.i) > irat * 1.5) bump("failed", `${Math.abs(r.i).toFixed(2)} A in a ${irat} A inductor - saturates/overheats`);
				else if (Math.abs(r.i) > irat) bump("overstress", `${Math.abs(r.i).toFixed(2)} A exceeds the ${irat} A rating`);
			} else if (/^F_/.test(id)) {
				r.kind = "fuse / PTC";
				const v = Vn(pn("1")) - Vn(pn("2"));
				r.vAcross = v;
				r.i = mode === "open" ? 0 : v / .1;
				r.p = mode === "open" ? 0 : v * r.i;
				theta = 80 * spread;
				if (mode === "open") bump("failed", "Fuse blew / PTC tripped (protective)");
				else if (Math.abs(r.i) > 1) bump("failed", `${Math.abs(r.i).toFixed(2)} A exceeds the 1 A trip current - it opens`);
			} else if (/^LED_/.test(id)) {
				r.kind = "LED";
				const a = pn("A"), k = pn("K");
				const v = Vn(a) - Vn(k);
				const vf = LED_VF[c.comp.value.toLowerCase()] ?? 2;
				const nn = 2, is = .01 / Math.exp(vf / (nn * VT));
				r.vAcross = v;
				r.i = mode === "open" ? 0 : v > -5 ? is * (Math.exp(Math.min(v / (nn * VT), 60)) - 1) : -.001;
				r.p = Math.max(0, v * r.i);
				theta = 300 * spread;
				r.maxTempC = 100;
				if (mode === "open") bump("failed", "LED burnt out (open)");
				else if (r.i > .04) bump("failed", `${(r.i * 1e3).toFixed(0)} mA through an LED rated 20 mA - it burns out`);
				else if (r.i > .022) bump("overstress", `${(r.i * 1e3).toFixed(0)} mA exceeds the 20 mA rating`);
				else if (r.i > .017) bump("hot", "Near the 20 mA limit");
				if (v < -5) bump("failed", `Reverse voltage ${(-v).toFixed(1)} V exceeds the 5 V LED reverse limit`);
			} else if (/^D_/.test(id)) {
				r.kind = "diode";
				const d = diodeSpec(c);
				const v = Vn(pn("A")) - Vn(pn("K"));
				r.vAcross = v;
				const is = .01 / Math.exp(d.vf / (d.n * VT));
				r.i = mode === "open" ? 0 : v > -d.vrMax ? is * (Math.exp(Math.min(v / (d.n * VT), 60)) - 1) : -1;
				r.p = Math.max(0, v * r.i);
				theta = d.theta * spread;
				r.maxTempC = 150;
				if (r.i > d.iRated * 1.5) bump("failed", `${r.i.toFixed(2)} A exceeds the ${d.iRated} A rating`);
				else if (r.i > d.iRated) bump("overstress", `${r.i.toFixed(2)} A exceeds the ${d.iRated} A rating`);
				if (v < -d.vrMax) bump("failed", `Reverse ${(-v).toFixed(0)} V exceeds the ${d.vrMax} V breakdown`);
			} else if (/^SW_/.test(id)) {
				r.kind = "switch";
				const v = Vn(pn("1")) - Vn(pn("2"));
				r.vAcross = v;
				r.i = input.closedSwitches.includes(ref) ? v / .05 : 0;
				r.p = v * r.i;
				theta = 100;
				if (Math.abs(r.i) > .05) bump("overstress", "Tactile switches are rated for 50 mA");
			} else if (regSpec(c)) {
				const reg = regSpec(c);
				r.kind = "voltage regulator";
				const st = S.reg.get(ref);
				const vin = Vn(pn(reg.pin.in)), vout = Vn(pn(reg.pin.out));
				r.vSupply = vin;
				r.vAcross = vin - vout;
				r.i = st?.iout ?? 0;
				r.p = Math.max(0, (vin - vout) * r.i + vin * reg.iq);
				theta = reg.theta * spread;
				r.maxTempC = reg.maxT;
				maxP = Infinity;
				if (vin > reg.vinAbs * 1.2) bump("burst", `${vin.toFixed(1)} V on the input (abs. max ${reg.vinAbs} V) - regulator destroyed, may vent`);
				else if (vin > reg.vinAbs) bump("failed", `${vin.toFixed(1)} V exceeds the ${reg.vinAbs} V absolute maximum`);
				if (st && !st.off && vin < reg.vout + reg.dropout - .01 && vin > .5) bump("overstress", `Dropout: ${vin.toFixed(2)} V in is below ${(reg.vout + reg.dropout).toFixed(2)} V needed - output sags to ${vout.toFixed(2)} V`);
				if (r.i > reg.iMax * 1.3) bump("failed", `${r.i.toFixed(2)} A load exceeds the ${reg.iMax} A limit - thermal shutdown / damage`);
				else if (r.i > reg.iMax) bump("overstress", `${r.i.toFixed(2)} A exceeds the ${reg.iMax} A rating`);
				if (vin < -.5) bump("failed", "Reverse input voltage");
			} else if (c.fp.id === "SOT-23" && /^Q/.test(ref)) {
				r.kind = "MOSFET";
				const on = S.fet.get(ref) ?? false;
				const vds = Vn(pn("D")) - Vn(pn("S")), vgs = Vn(pn("G")) - Vn(pn("S"));
				r.vAcross = vds;
				r.i = on ? vds / .04 : 0;
				r.p = on ? vds * r.i : 0;
				theta = 160 * spread;
				r.maxTempC = 150;
				if (Math.abs(vgs) > 12) bump("failed", `Vgs ${vgs.toFixed(1)} V exceeds ±12 V - gate oxide punctures`);
				if (vds > 30) bump("failed", `Vds ${vds.toFixed(1)} V exceeds the 30 V rating`);
				if (r.i > 5.7) bump("failed", `${r.i.toFixed(1)} A exceeds the 5.7 A rating`);
				else if (r.i > 3) bump("hot", `${r.i.toFixed(1)} A: needs copper area for cooling`);
			} else if ([
				"ic",
				"qfp",
				"qfn",
				"module",
				"dip"
			].includes(c.fp.body.kind)) {
				const spec = icSpec(c);
				r.kind = spec.name;
				const rail = railOf(c);
				const v = rail >= 0 ? Vn(rail) : 0;
				r.vSupply = v;
				r.i = S.ic.get(ref) ?? 0;
				r.p = v * r.i;
				theta = spec.theta * spread;
				r.maxTempC = spec.maxT;
				if (mode === "short") bump("failed", "Destroyed (shorted supply)");
				if (v > spec.vAbs * 1.15) bump("burst", `${v.toFixed(1)} V on a ${spec.vAbs} V-max supply pin - the chip is destroyed and can crack/burn`);
				else if (v > spec.vAbs) bump("failed", `${v.toFixed(1)} V exceeds the ${spec.vAbs} V absolute maximum`);
				else if (v > spec.vMax) bump("overstress", `${v.toFixed(2)} V is above the ${spec.vMax} V recommended maximum`);
				if (rail >= 0 && v < spec.vMin && v > .2) bump("overstress", `Brown-out: ${v.toFixed(2)} V is below the ${spec.vMin} V minimum - it will reset / misbehave`);
				if (v < -.5) bump("failed", "Reverse supply voltage");
				if (spec.name === "unknown IC") r.messages.push("Unknown IC: assumed 10 mA and 6 V abs. max");
			} else continue;
			if (Number.isFinite(maxP) && r.p > 0) {
				if (r.p > maxP * 2) bump("failed", `${(r.p * 1e3).toFixed(0)} mW in a ${(maxP * 1e3).toFixed(0)} mW part - it burns out`);
				else if (r.p > maxP) bump("overstress", `${(r.p * 1e3).toFixed(0)} mW exceeds the ${(maxP * 1e3).toFixed(0)} mW rating`);
				else if (r.p > maxP * .8) bump("hot", `${(r.p / maxP * 100).toFixed(0)}% of power rating`);
			}
			r.theta = theta;
			out.push(r);
		}
		return out;
	}
	runAll();
	const firstFail = /* @__PURE__ */ new Set();
	for (let round = 0; round < (input.cascade ? 3 : 0); round++) {
		const newDead = new Map(dead);
		for (const r of results) {
			if (STATUS_RANK[r.status] < STATUS_RANK.failed || dead.has(r.ref)) continue;
			const id = r.fp;
			const mode = /^(R_|LED_|F_|L_)/.test(id) ? "open" : /^(C_|CP_)/.test(id) ? "short" : /^(SOT-223|TO-)/.test(id) ? "short" : null;
			if (mode) {
				newDead.set(r.ref, mode);
				events.push(`Round ${round + 1}: ${r.ref} (${r.kind}) fails ${mode === "open" ? "open" : "short"} - ${r.messages[0] ?? ""}`);
				firstFail.add(r.ref);
			}
		}
		if (newDead.size === dead.size) break;
		const before = new Map(results.map((r) => [r.ref, r]));
		dead = newDead;
		rounds++;
		runAll();
		for (const r of results) {
			const b0 = before.get(r.ref);
			if (b0 && firstFail.has(r.ref) && STATUS_RANK[b0.status] > STATUS_RANK[r.status]) {
				r.status = b0.status;
				r.messages = [...b0.messages, ...r.messages.filter((m) => !b0.messages.includes(m))];
			}
		}
	}
	const S = solved;
	const sres = S.src;
	for (const s of sres) if (s.limited) events.unshift(`Supply ${s.id} (${s.net}) hit its ${s.limitA} A current limit - voltage collapses to ${s.vActual.toFixed(2)} V`);
	const netPinI = /* @__PURE__ */ new Map();
	for (const r of results) {
		board.comps.find((q) => q.ref === r.ref);
		for (const p of board.pads) if (p.ref === r.ref && p.net >= 0) {
			const share = Math.abs(r.i) / Math.max(1, new Set(board.pads.filter((q) => q.ref === r.ref && q.net >= 0).map((q) => q.pin)).size / 2);
			netPinI.set(p.net, Math.max(netPinI.get(p.net) ?? 0, Math.abs(r.i), share));
		}
	}
	for (const s of sres) netPinI.set(nets.findIndex((q) => q.name === s.net), Math.max(netPinI.get(nets.findIndex((q) => q.name === s.net)) ?? 0, Math.abs(s.iA)));
	const tRes = [];
	const RHO = 1.72e-8, T_CU = 35e-6;
	for (const t of board.tracks) {
		let len = 0;
		for (let i = 0; i + 1 < t.pts.length; i++) len += Math.hypot(t.pts[i + 1][0] - t.pts[i][0], t.pts[i + 1][1] - t.pts[i][1]);
		if (len < .2) continue;
		const I = netPinI.get(t.net) ?? 0;
		const inner = t.layer !== 0 && t.layer !== board.layers - 1;
		const areaMil2 = t.width / .0254 * 1.378;
		const dT = I > 0 ? Math.pow(I / ((inner ? .024 : .048) * Math.pow(areaMil2, .725)), 1 / .44) : 0;
		const dropMv = I * (RHO * (len / 1e3) / (t.width / 1e3 * T_CU)) * 1e3;
		const status = dT > 100 ? "failed" : dT > 45 ? "overstress" : dT > 20 ? "hot" : dT > 8 ? "warm" : "ok";
		const mid = t.pts[Math.floor(t.pts.length / 2)];
		tRes.push({
			net: nets[t.net]?.name ?? "",
			layer: t.layer,
			width: t.width,
			lengthMm: len,
			iA: I,
			dT,
			dropMv,
			status,
			x: mid[0],
			y: mid[1]
		});
	}
	const cell = .5;
	const nxh = Math.max(2, Math.ceil(board.width / cell)), nyh = Math.max(2, Math.ceil(board.height / cell));
	const q = new Float64Array(nxh * nyh);
	const cellArea = (cell / 1e3) ** 2;
	let totalW = 0;
	for (const r of results) {
		const c = board.comps.find((x) => x.ref === r.ref);
		const P = Math.max(0, r.p);
		totalW += P;
		if (P <= 0) continue;
		const w = c.fp.body.w, h = c.fp.body.h, sw = c.rot % 180 ? h : w, sh = c.rot % 180 ? w : h;
		const i0 = Math.max(0, Math.floor((c.x - sw / 2) / cell)), i1 = Math.min(nxh - 1, Math.ceil((c.x + sw / 2) / cell));
		const j0 = Math.max(0, Math.floor((c.y - sh / 2) / cell)), j1 = Math.min(nyh - 1, Math.ceil((c.y + sh / 2) / cell));
		const cnt = Math.max(1, (i1 - i0 + 1) * (j1 - j0 + 1));
		for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) q[j * nxh + i] += P / cnt / cellArea;
	}
	for (const t of tRes) {
		const P = t.iA * t.iA * (RHO * (t.lengthMm / 1e3) / (t.width / 1e3 * T_CU));
		totalW += P;
		const i = Math.min(nxh - 1, Math.max(0, Math.floor(t.x / cell))), j = Math.min(nyh - 1, Math.max(0, Math.floor(t.y / cell)));
		q[j * nxh + i] += P / cellArea;
	}
	const nCuOuter = 2, nPlane = board.planes.length, nInner = Math.max(0, board.layers - 2 - nPlane);
	const kt = 385 * T_CU * (nCuOuter * .5 + nPlane * .9 + nInner * .5) + .3 * (board.settings.thickness / 1e3);
	const hConv = 20;
	const Tamb = input.ambientC;
	const T = new Float64Array(nxh * nyh).fill(Tamb);
	const dx2 = (cell / 1e3) ** 2;
	4 * kt / dx2 + hConv;
	for (let it = 0; it < 600; it++) {
		let md = 0;
		for (let j = 0; j < nyh; j++) for (let i = 0; i < nxh; i++) {
			const idx = j * nxh + i;
			let sum = 0, cnt = 0;
			if (i > 0) {
				sum += T[idx - 1];
				cnt++;
			}
			if (i < nxh - 1) {
				sum += T[idx + 1];
				cnt++;
			}
			if (j > 0) {
				sum += T[idx - nxh];
				cnt++;
			}
			if (j < nyh - 1) {
				sum += T[idx + nxh];
				cnt++;
			}
			const dg = cnt * kt / dx2 + hConv;
			const nv = (kt / dx2 * sum + q[idx] + hConv * Tamb) / dg;
			md = Math.max(md, Math.abs(nv - T[idx]));
			T[idx] = T[idx] + 1.6 * (nv - T[idx]);
		}
		if (md < 1e-4) break;
	}
	let tmax = -1e9, tmin = 1e9;
	for (let k = 0; k < T.length; k++) {
		tmax = Math.max(tmax, T[k]);
		tmin = Math.min(tmin, T[k]);
	}
	const fieldAt = (x, y) => T[Math.min(nyh - 1, Math.max(0, Math.floor(y / cell))) * nxh + Math.min(nxh - 1, Math.max(0, Math.floor(x / cell)))];
	const boardRise = totalW / (hConv * (board.width * board.height) * 1e-6);
	for (const r of results) {
		const theta = r.theta ?? 150;
		r.tempC = fieldAt(r.x, r.y) + Math.max(0, r.p) * theta * .7;
		const margin = r.maxTempC;
		const bumpT = (st, msg) => {
			if (STATUS_RANK[st] > STATUS_RANK[r.status]) r.status = st;
			r.messages.push(msg);
		};
		if (r.tempC > margin * 1.25) bumpT("failed", `${r.tempC.toFixed(0)} °C is far above its ${margin} °C limit - it fails`);
		else if (r.tempC > margin) bumpT("overstress", `${r.tempC.toFixed(0)} °C exceeds the ${margin} °C maximum`);
		else if (r.tempC > margin * .85) bumpT("hot", `${r.tempC.toFixed(0)} °C is within 15% of the ${margin} °C limit`);
		else if (r.tempC > 60) bumpT("warm", `${r.tempC.toFixed(0)} °C - too hot to touch comfortably`);
		if (r.status === "ok" && Math.abs(r.i) < 1e-9 && r.p < 1e-9 && r.vSupply < .1 && Math.abs(r.vAcross) < .01) r.status = "off";
	}
	const netV = {};
	nets.forEach((x, i) => netV[x.name] = S.V[i]);
	if (tmax > 130) events.push(`Board hot spot reaches ${tmax.toFixed(0)} °C - above typical FR-4 Tg (130-140 °C): delamination risk`);
	for (const s of sres) {
		const pr = s.pin ? connectorRating(board, s.pin) : void 0;
		if (pr !== void 0) {
			s.pinRatingA = pr;
			if (Math.abs(s.iA) > pr) events.push(`Source pin ${s.pin} carries ${Math.abs(s.iA).toFixed(2)} A - above its ${pr} A connector rating`);
		}
	}
	const worstTrack = /* @__PURE__ */ new Map();
	for (const t of tRes) if (STATUS_RANK[t.status] >= STATUS_RANK.overstress && t.dT > (worstTrack.get(t.net)?.dT ?? 0)) worstTrack.set(t.net, t);
	for (const t of worstTrack.values()) events.push(`Trace on ${t.net} (${t.width} mm) carrying up to ${t.iA.toFixed(2)} A would heat by ~${t.dT.toFixed(0)} °C${t.status === "failed" ? " and fuse" : ""}`);
	for (const r of results) if (STATUS_RANK[r.status] >= STATUS_RANK.failed) events.push(`${r.ref} ${r.status === "burst" ? "BURSTS" : "FAILS"}: ${r.messages[0]}`);
	return {
		ok: true,
		netV,
		comps: results,
		tracks: tRes,
		sources: sres,
		heat: {
			nx: nxh,
			ny: nyh,
			cell,
			T: Float32Array.from(T),
			max: tmax,
			min: tmin
		},
		totalW,
		boardRiseC: boardRise,
		maxBoardC: tmax,
		events,
		cascadeRounds: rounds
	};
}
function connectorRating(board, pin) {
	const ref = pin.split(".")[0];
	const c = board.comps.find((q) => q.ref === ref);
	if (!c) return void 0;
	const id = c.fp.id;
	if (/USB_C/.test(id)) return 3;
	if (/JST_PH/.test(id)) return 2;
	if (/JST_XH/.test(id)) return 3;
	if (/Terminal/.test(id)) return 10;
	if (/PinHeader/.test(id)) return 1;
}
// src/types.ts
const DEFAULT_SETTINGS = {
	trackWidth: .25,
	powerTrackWidth: .5,
	clearance: .2,
	viaDiameter: .6,
	viaDrill: .3,
	edgeClearance: .4,
	groundPour: true,
	thickness: 1.6,
	maskColor: "#1f7a3a",
	silkColor: "#ffffff",
	finish: "HASL",
	layers: 0
};
// src/mcp.ts
const MCP_VERSION = "1.0.0";
const MAX_JSON_CHARS = 6e5;
const MAX_COMPONENTS = 160;
const ok = (data) => ({ content: [{
	type: "text",
	text: typeof data === "string" ? data : JSON.stringify(data, null, 2)
}] });
const fail = (msg) => ({
	content: [{
		type: "text",
		text: msg
	}],
	isError: true
});
const designArg = {
	type: "object",
	description: "A PCBx2energy design JSON. Call get_design_format first to see the exact format and rules."
};
const TOOLS = [
	{
		name: "get_design_format",
		title: "Get design format",
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false
		},
		description: "Returns the JSON Schema of a PCBx2energy design plus the design rules and the footprint catalog. Call this first, then write a design JSON and pass it to the other tools.",
		inputSchema: {
			type: "object",
			properties: { include_catalog: {
				type: "boolean",
				description: "Include the full footprint catalog text (long). Default true."
			} }
		}
	},
	{
		name: "search_footprints",
		title: "Search footprints",
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false
		},
		description: "Search the built-in footprint library (about 330 parts: passives, ICs, QFN/BGA, connectors, SD/RJ45/HDMI/FPC, relays, battery holders, SMA, ESP32/RP2040 modules...). Returns ids to use in a design.",
		inputSchema: {
			type: "object",
			properties: {
				query: {
					type: "string",
					description: "Words to match in the id or description, e.g. \"microsd\", \"usb-c\", \"qfn-40\", \"relay\". Empty lists the first 60."
				},
				limit: {
					type: "integer",
					minimum: 1,
					maximum: 100
				}
			}
		}
	},
	{
		name: "get_footprint",
		title: "Get footprint details",
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false
		},
		description: "Full details of one footprint: description and pin functions, pad geometry, body size, aliases, whether its geometry is only nominal.",
		inputSchema: {
			type: "object",
			properties: { id: { type: "string" } },
			required: ["id"]
		}
	},
	{
		name: "check_design",
		title: "Check design (ERC)",
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false
		},
		description: "Electrical rule check (ERC) of a design: missing decoupling caps, LED resistors, USB-C CC resistors, unconnected pins, unknown footprints or pins. Fast. Run it before build_pcb.",
		inputSchema: {
			type: "object",
			properties: { design: designArg },
			required: ["design"]
		}
	},
	{
		name: "build_pcb",
		title: "Build and route PCB",
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false
		},
		description: "Places, routes and design-rule-checks the board (several attempts, grows the board if needed). Returns board size, layer count, track/via counts, unrouted nets and DRC problems. Can take up to a minute for big boards.",
		inputSchema: {
			type: "object",
			properties: {
				design: designArg,
				layers: {
					type: "integer",
					enum: [
						0,
						2,
						4,
						6,
						8,
						10
					],
					description: "0 = automatic (default)."
				},
				runs: {
					type: "integer",
					minimum: 1,
					maximum: 5,
					description: "DRC attempts (default 3)."
				}
			},
			required: ["design"]
		}
	},
	{
		name: "simulate_power",
		title: "Simulate power and heat",
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false
		},
		description: "DC power and thermal simulation of the built board: supply a voltage and current limit to a net or pin and get node voltages, per-part power/temperature/status (ok, warm, hot, overstress, failed, burst), trace heating and the failure cascade.",
		inputSchema: {
			type: "object",
			properties: {
				design: designArg,
				sources: {
					type: "array",
					items: {
						type: "object",
						properties: {
							target: {
								type: "string",
								description: "Net name (e.g. VBUS) or REF.PIN"
							},
							volts: { type: "number" },
							limitA: {
								type: "number",
								description: "Current limit in amps"
							}
						},
						required: [
							"target",
							"volts",
							"limitA"
						]
					}
				},
				ambientC: { type: "number" },
				closedSwitches: {
					type: "array",
					items: { type: "string" },
					description: "Refs of switches/buttons to treat as pressed."
				},
				cascade: {
					type: "boolean",
					description: "Let failed parts take others down (default true)."
				}
			},
			required: ["design", "sources"]
		}
	},
	{
		name: "export_fab_package",
		title: "Export factory files",
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false
		},
		description: "Builds the manufacturing files for JLCPCB, PCBWay or OSH Park: Gerber + drill files, BOM CSV, pick-and-place CSV and a README. Returns the BOM, pick-and-place and file list as text; set include_zip to also get the full ZIP as a base64 blob.",
		inputSchema: {
			type: "object",
			properties: {
				design: designArg,
				fab: {
					type: "string",
					enum: [
						"jlcpcb",
						"pcbway",
						"oshpark"
					]
				},
				layers: {
					type: "integer",
					enum: [
						0,
						2,
						4,
						6,
						8,
						10
					]
				},
				include_zip: { type: "boolean" }
			},
			required: ["design", "fab"]
		}
	}
];
function parseDesign(arg) {
	let d = arg;
	if (typeof d === "string") {
		if (d.length > MAX_JSON_CHARS) throw new Error("Design JSON is too large.");
		try {
			d = JSON.parse(d);
		} catch {
			throw new Error("design is not valid JSON.");
		}
	}
	if (!d || typeof d !== "object") throw new Error("design must be a JSON object. Call get_design_format.");
	if (JSON.stringify(d).length > MAX_JSON_CHARS) throw new Error("Design JSON is too large.");
	const design = d;
	if (!Array.isArray(design.components) || !Array.isArray(design.nets)) throw new Error("design needs \"components\" and \"nets\" arrays. Call get_design_format.");
	if (design.components.length > MAX_COMPONENTS) throw new Error(`Too many components (max ${MAX_COMPONENTS}).`);
	design.name ||= "Untitled";
	design.description ||= "";
	design.board ??= {
		width: 0,
		height: 0,
		cornerRadius: 1
	};
	return normalizeDesign(design);
}
function settingsFor(layers) {
	return {
		...DEFAULT_SETTINGS,
		layers: [
			0,
			2,
			4,
			6,
			8,
			10
		].includes(layers ?? 0) ? layers ?? 0 : 0
	};
}
function boardSummary(board, drcIssues) {
	const errs = drcIssues.filter((i) => i.kind !== "warning");
	return {
		sizeMm: `${board.width.toFixed(1)} x ${board.height.toFixed(1)}`,
		layers: board.layers,
		parts: board.comps.length,
		tracks: board.tracks.length,
		vias: board.vias.length,
		unroutedNets: board.unrouted,
		drcErrors: errs.length,
		drcProblems: errs.slice(0, 20).map((i) => `${i.kind}: ${i.msg}`),
		warnings: drcIssues.filter((i) => i.kind === "warning").slice(0, 10).map((i) => i.msg),
		routeLog: board.routeLog.slice(-6)
	};
}
async function callTool(name, args = {}) {
	try {
		switch (name) {
			case "get_design_format": {
				const cat = args.include_catalog === false ? "" : `\n\n=== DESIGN RULES + FOOTPRINT CATALOG ===\n${systemPrompt()}`;
				return ok(`JSON Schema of a design (additionalProperties false; give every required key, use empty arrays/strings when nothing applies):\n${JSON.stringify(DESIGN_SCHEMA)}${cat}`);
			}
			case "search_footprints": {
				const q = String(args.query ?? "").toLowerCase().trim();
				const limit = Math.min(100, Math.max(1, Number(args.limit) || 60));
				const words = q.split(/\s+/).filter(Boolean);
				const hits = FOOTPRINT_IDS.filter((id) => {
					const hay = `${id} ${FOOTPRINTS[id].description}`.toLowerCase();
					return words.every((w) => hay.includes(w));
				}).slice(0, limit).map((id) => ({
					id,
					pins: FOOTPRINTS[id].pinCount,
					mount: FOOTPRINTS[id].mount,
					nominalGeometry: !!FOOTPRINTS[id].approx,
					description: FOOTPRINTS[id].description
				}));
				return ok({
					total: hits.length,
					footprints: hits,
					note: "Nothing fits? Define your own in the design under \"customFootprints\" (see get_design_format)."
				});
			}
			case "get_footprint": {
				const f = getFootprint(String(args.id ?? ""));
				if (!f) return fail(`No footprint "${args.id}". Use search_footprints.`);
				return ok({
					id: f.id,
					description: f.description,
					mount: f.mount,
					edge: f.edge ?? null,
					pinCount: f.pinCount,
					nominalGeometry: !!f.approx,
					aliases: f.aliases ?? {},
					bridgedPins: f.bridgedPins ?? [],
					body: f.body,
					courtyard: f.courtyard,
					pads: f.pads
				});
			}
			case "check_design": {
				const d = parseDesign(args.design);
				const issues = runErc(d);
				const errors = issues.filter((i) => i.severity === "error");
				return ok({
					ok: errors.length === 0,
					errors: errors.map((i) => i.msg),
					warnings: issues.filter((i) => i.severity === "warn").map((i) => i.msg),
					components: d.components.length,
					nets: d.nets.length
				});
			}
			case "build_pcb": {
				const d = parseDesign(args.design);
				const runs = Math.min(5, Math.max(1, Number(args.runs) || 3));
				const r = runDrcRuns(d, settingsFor(Number(args.layers) || 0), runs);
				const all = runDrc(r.board);
				return ok({
					ok: r.issues.length === 0,
					...boardSummary(r.board, all),
					attempts: r.runs.map((x) => ({
						run: x.run,
						errors: x.errors,
						size: x.boardSize,
						ms: x.ms
					}))
				});
			}
			case "simulate_power": {
				const d = parseDesign(args.design);
				const srcIn = Array.isArray(args.sources) ? args.sources : [];
				if (!srcIn.length) return fail("Give at least one source: {target, volts, limitA}.");
				const input = {
					sources: srcIn.slice(0, 8).map((s, i) => ({
						id: `s${i + 1}`,
						target: String(s.target ?? ""),
						volts: Number(s.volts) || 0,
						limitA: Number(s.limitA) || 1,
						enabled: true
					})),
					ambientC: Number.isFinite(Number(args.ambientC)) ? Number(args.ambientC) : 25,
					closedSwitches: Array.isArray(args.closedSwitches) ? args.closedSwitches.map(String) : [],
					cascade: args.cascade !== false
				};
				const board = runDrcRuns(d, settingsFor(0), 2).board;
				const r = simulate(board, input);
				if (!r.ok) return fail(r.error ?? "Simulation failed.");
				return ok({
					totalPowerW: +r.totalW.toFixed(3),
					boardRiseC: +r.boardRiseC.toFixed(1),
					maxBoardC: +r.maxBoardC.toFixed(1),
					cascadeRounds: r.cascadeRounds,
					events: r.events.slice(0, 30),
					sources: r.sources.map((s) => ({
						net: s.net,
						setV: s.volts,
						actualV: +s.vActual.toFixed(3),
						amps: +s.iA.toFixed(4),
						limited: s.limited,
						watts: +s.pW.toFixed(3)
					})),
					nodeVoltages: Object.fromEntries(Object.entries(r.netV).map(([k, v]) => [k, +v.toFixed(3)])),
					parts: r.comps.filter((c) => c.status !== "off").map((c) => ({
						ref: c.ref,
						kind: c.kind,
						status: c.status,
						volts: +c.vAcross.toFixed(2),
						amps: +c.i.toFixed(4),
						watts: +c.p.toFixed(4),
						tempC: +c.tempC.toFixed(1),
						maxTempC: c.maxTempC,
						notes: c.messages.slice(0, 3)
					})),
					hotTraces: r.tracks.filter((t) => t.status !== "ok" && t.status !== "off").slice(0, 10).map((t) => ({
						net: t.net,
						amps: +t.iA.toFixed(3),
						riseC: +t.dT.toFixed(1),
						status: t.status
					}))
				});
			}
			case "export_fab_package": {
				const fab = String(args.fab ?? "");
				if (!(fab in FABS)) return fail("fab must be jlcpcb, pcbway or oshpark.");
				const r = runDrcRuns(parseDesign(args.design), settingsFor(Number(args.layers) || 0), 3);
				if (r.issues.length) return fail(`The board still has ${r.issues.length} DRC problem(s), so no files were produced:\n${r.issues.slice(0, 10).map((i) => `${i.kind}: ${i.msg}`).join("\n")}\nFix the design (or use a bigger board / more layers) and try again.`);
				if (fab === "oshpark" && r.board.layers > 4) return fail("OSH Park only builds 2 and 4 layer boards. Use layers 2 or 4, or choose jlcpcb/pcbway.");
				const pkg = await buildFabPackage(r.board, fab);
				const text = (f) => typeof f.content === "string" ? f.content : new TextDecoder().decode(f.content);
				const out = { content: [
					{
						type: "text",
						text: JSON.stringify({
							ok: true,
							...boardSummary(r.board, runDrc(r.board)),
							files: [
								pkg.gerberZip.name,
								pkg.bom.name,
								pkg.pnp.name,
								pkg.readme.name,
								pkg.all.name
							],
							zipBytes: pkg.all.content.length
						}, null, 2)
					},
					{
						type: "text",
						text: `--- ${pkg.bom.name} ---\n${text(pkg.bom)}`
					},
					{
						type: "text",
						text: `--- ${pkg.pnp.name} ---\n${text(pkg.pnp)}`
					},
					{
						type: "text",
						text: `--- ${pkg.readme.name} ---\n${text(pkg.readme)}`
					}
				] };
				if (args.include_zip) out.content.push({
					type: "resource",
					resource: {
						uri: `pcbx2energy://export/${pkg.all.name}`,
						mimeType: "application/zip",
						blob: Buffer.from(pkg.all.content).toString("base64")
					}
				});
				return out;
			}
			default: return fail(`Unknown tool "${name}".`);
		}
	} catch (e) {
		return fail(e.message || String(e));
	} finally {
		registerCustomFootprints([]);
	}
}
const SUPPORTED = [
	"2025-06-18",
	"2025-03-26",
	"2024-11-05"
];
async function handleRpc(msg) {
	const id = msg.id ?? null;
	const reply = (result) => ({
		jsonrpc: "2.0",
		id,
		result
	});
	const error = (code, message) => ({
		jsonrpc: "2.0",
		id,
		error: {
			code,
			message
		}
	});
	if (msg.id === void 0 || msg.id === null) return null;
	switch (msg.method) {
		case "initialize": {
			const want = String(msg.params?.protocolVersion ?? "");
			return reply({
				protocolVersion: SUPPORTED.includes(want) ? want : SUPPORTED[0],
				capabilities: { tools: { listChanged: false } },
				serverInfo: {
					name: "pcbx2energy",
					title: "PCBx2energy PCB design",
					version: MCP_VERSION
				},
				instructions: "Design a circuit as JSON (call get_design_format first), then check_design, build_pcb, optionally simulate_power, and export_fab_package for JLCPCB/PCBWay/OSH Park files."
			});
		}
		case "ping": return reply({});
		case "tools/list": return reply({ tools: TOOLS });
		case "tools/call": {
			const name = String(msg.params?.name ?? "");
			if (!TOOLS.some((t) => t.name === name)) return error(-32602, `Unknown tool: ${name}`);
			return reply(await callTool(name, msg.params?.arguments ?? {}));
		}
		case "resources/list": return reply({ resources: [] });
		case "prompts/list": return reply({ prompts: [] });
		default: return error(-32601, `Method not found: ${msg.method}`);
	}
}
// src/oauth.ts
const enc = new TextEncoder();
const FALLBACK_SECRET = "pcbx2energy-mcp-public-v1";
const b64u = (b) => {
	const u = typeof b === "string" ? enc.encode(b) : b instanceof Uint8Array ? b : new Uint8Array(b);
	let s = "";
	for (const c of u) s += String.fromCharCode(c);
	return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};
const unb64u = (s) => {
	const p = s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4);
	const bin = atob(p);
	return Uint8Array.from(bin, (c) => c.charCodeAt(0));
};
const secretKey = (secret) => crypto.subtle.importKey("raw", enc.encode(secret), {
	name: "HMAC",
	hash: "SHA-256"
}, false, ["sign", "verify"]);
async function sign(payload, secret = FALLBACK_SECRET) {
	const body = b64u(JSON.stringify(payload));
	const sig = await crypto.subtle.sign("HMAC", await secretKey(secret), enc.encode(body));
	return `${body}.${b64u(sig)}`;
}
/** Returns the payload if the signature is valid and not expired, else null. */
async function verify(token, secret = FALLBACK_SECRET) {
	const [body, sig] = String(token ?? "").split(".");
	if (!body || !sig) return null;
	try {
		if (!await crypto.subtle.verify("HMAC", await secretKey(secret), unb64u(sig), enc.encode(body))) return null;
		const p = JSON.parse(new TextDecoder().decode(unb64u(body)));
		if (typeof p.exp === "number" && p.exp < Date.now() / 1e3) return null;
		return p;
	} catch {
		return null;
	}
}
const now = () => Math.floor(Date.now() / 1e3);
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[c]);
const ACCESS_TTL = 3600;
const REFRESH_TTL = 2592e3;
const CORS = {
	"access-control-allow-origin": "*",
	"access-control-allow-methods": "POST, GET, OPTIONS",
	"access-control-allow-headers": "content-type, accept, authorization, mcp-protocol-version, mcp-session-id",
	"access-control-expose-headers": "www-authenticate, mcp-session-id"
};
const cors = CORS;
const jsonRes = (body, status = 200, extra = {}) => new Response(JSON.stringify(body), {
	status,
	headers: {
		"content-type": "application/json",
		"cache-control": "no-store",
		...CORS,
		...extra
	}
});
const oauthError = (error, description, status = 400) => jsonRes({
	error,
	error_description: description
}, status);
function originOf(req) {
	const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host") ?? new URL(req.url).host;
	return `${req.headers.get("x-forwarded-proto")?.split(",")[0] ?? (/^(localhost|127\.)/.test(host) ? "http" : "https")}://${host.split(",")[0].trim()}`;
}
function protectedResourceMetadata(origin) {
	return {
		resource: `${origin}/api/mcp`,
		authorization_servers: [origin],
		scopes_supported: ["mcp"],
		bearer_methods_supported: ["header"],
		resource_name: "PCBx2energy PCB design tools"
	};
}
function authServerMetadata(origin) {
	return {
		issuer: origin,
		authorization_endpoint: `${origin}/oauth/authorize`,
		token_endpoint: `${origin}/oauth/token`,
		registration_endpoint: `${origin}/oauth/register`,
		response_types_supported: ["code"],
		grant_types_supported: ["authorization_code", "refresh_token"],
		code_challenge_methods_supported: ["S256"],
		token_endpoint_auth_methods_supported: ["none"],
		scopes_supported: ["mcp"]
	};
}
const redirectOk = (u) => {
	try {
		const x = new URL(u);
		return x.protocol === "https:" || x.protocol === "http:" && /^(localhost|127\.0\.0\.1|\[::1\])$/.test(x.hostname) || /^[a-z][a-z0-9+.-]*:$/.test(x.protocol) && ![
			"javascript:",
			"data:",
			"file:",
			"vbscript:"
		].includes(x.protocol);
	} catch {
		return false;
	}
};
/** RFC 7591 dynamic client registration. The client id carries its redirect URIs, signed. */
async function register(req, secret) {
	let b = {};
	try {
		b = await req.json();
	} catch {
		return oauthError("invalid_client_metadata", "Body must be JSON.");
	}
	const uris = Array.isArray(b.redirect_uris) ? b.redirect_uris.map(String).slice(0, 10) : [];
	if (!uris.length || !uris.every(redirectOk)) return oauthError("invalid_redirect_uri", "redirect_uris must be https (or localhost) URLs.");
	const name = String(b.client_name ?? "MCP client").slice(0, 80);
	const iat = now();
	const client_id = await sign({
		t: "client",
		uris,
		name,
		iat
	}, secret);
	return jsonRes({
		client_id,
		client_id_issued_at: iat,
		client_name: name,
		redirect_uris: uris,
		grant_types: ["authorization_code", "refresh_token"],
		response_types: ["code"],
		token_endpoint_auth_method: "none",
		scope: "mcp"
	}, 201);
}
const page = (title, body, status = 200) => new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${esc(title)}</title><style>
:root{color-scheme:light dark}body{font:16px/1.5 system-ui,sans-serif;margin:0;min-height:100vh;display:grid;place-items:center;background:#f3f4f9;color:#151922}
@media(prefers-color-scheme:dark){body{background:#0a0c10;color:#e9ecf3}.c{background:#11141b!important;border-color:#252b38!important}}
.c{max-width:440px;margin:16px;padding:28px;background:#fff;border:1px solid #e0e4ee;border-radius:18px;box-shadow:0 10px 40px #0002}
h1{font-size:20px;margin:0 0 8px}p{margin:8px 0;color:inherit;opacity:.85}code{background:#7c5cff22;padding:2px 6px;border-radius:6px;word-break:break-all}
.row{display:flex;gap:10px;margin-top:20px}button{flex:1;padding:12px;border-radius:12px;border:1px solid #8884;font:inherit;font-weight:600;cursor:pointer;background:transparent;color:inherit}
button.p{background:linear-gradient(135deg,#7c5cff,#5b8cff);color:#fff;border-color:transparent}</style></head><body><div class="c">${body}</div></body></html>`, {
	status,
	headers: {
		"content-type": "text/html; charset=utf-8",
		"cache-control": "no-store",
		"x-frame-options": "DENY",
		"content-security-policy": "default-src 'none'; style-src 'unsafe-inline'; form-action 'self' https: http: *; frame-ancestors 'none'"
	}
});
/** Authorization endpoint: GET shows the consent page, POST handles Allow/Deny. */
async function authorize(req, secret) {
	const url = new URL(req.url);
	if (req.method === "POST") {
		const f = await req.formData();
		const ar = await verify(String(f.get("req") ?? ""), secret);
		if (!ar || ar.t !== "authreq") return page("Expired", "<h1>This request expired</h1><p>Go back to your app and start the connection again.</p>", 400);
		const back = new URL(ar.ru);
		if (ar.st) back.searchParams.set("state", ar.st);
		if (f.get("decision") !== "allow") {
			back.searchParams.set("error", "access_denied");
			return Response.redirect(back.toString(), 302);
		}
		const code = await sign({
			t: "code",
			cid: ar.cid,
			ru: ar.ru,
			cc: ar.cc,
			exp: now() + 300
		}, secret);
		back.searchParams.set("code", code);
		back.searchParams.set("iss", originOf(req));
		return Response.redirect(back.toString(), 302);
	}
	const q = url.searchParams;
	const client = await verify(q.get("client_id") ?? "", secret);
	if (!client || client.t !== "client") return page("Unknown app", "<h1>Unknown app</h1><p>This app is not registered. Remove the connector and add it again.</p>", 400);
	const ru = q.get("redirect_uri") ?? client.uris[0];
	if (!client.uris.includes(ru)) return page("Bad redirect", "<h1>Redirect address not allowed</h1><p>It does not match the one the app registered.</p>", 400);
	const bad = (error) => {
		const b = new URL(ru);
		b.searchParams.set("error", error);
		if (q.get("state")) b.searchParams.set("state", q.get("state"));
		return Response.redirect(b.toString(), 302);
	};
	if (q.get("response_type") !== "code") return bad("unsupported_response_type");
	if (!q.get("code_challenge") || (q.get("code_challenge_method") ?? "plain") !== "S256") return bad("invalid_request");
	const blob = await sign({
		t: "authreq",
		cid: q.get("client_id"),
		ru,
		cc: q.get("code_challenge"),
		st: q.get("state") ?? "",
		name: client.name,
		exp: now() + 900
	}, secret);
	let host = ru;
	try {
		host = new URL(ru).host || new URL(ru).protocol;
	} catch {}
	return page("Connect to PCBx2energy", `<h1>Connect “${esc(client.name)}” to PCBx2energy?</h1>
<p>This lets the app run PCBx2energy’s PCB tools: check a circuit, lay out and route a board, simulate power, and build factory files.</p>
<p>It does <b>not</b> get access to your account or your saved boards. After you allow, you return to <code>${esc(host)}</code>.</p>
<form method="post" action="${esc(originOf(req))}/oauth/authorize"><input type="hidden" name="req" value="${esc(blob)}"><div class="row"><button name="decision" value="deny" type="submit">Cancel</button><button class="p" name="decision" value="allow" type="submit">Allow</button></div></form>`);
}
async function s256(verifier) {
	return b64u(await crypto.subtle.digest("SHA-256", enc.encode(verifier)));
}
async function issue(cid, secret) {
	const access_token = await sign({
		t: "at",
		cid,
		exp: now() + ACCESS_TTL,
		scope: "mcp"
	}, secret);
	const refresh_token = await sign({
		t: "rt",
		cid,
		exp: now() + REFRESH_TTL
	}, secret);
	return jsonRes({
		access_token,
		token_type: "Bearer",
		expires_in: ACCESS_TTL,
		refresh_token,
		scope: "mcp"
	});
}
async function token(req, secret) {
	if (req.method !== "POST") return oauthError("invalid_request", "POST required.", 405);
	let p;
	if ((req.headers.get("content-type") ?? "").includes("application/json")) try {
		p = new URLSearchParams(Object.entries(await req.json()).map(([k, v]) => [k, String(v)]));
	} catch {
		return oauthError("invalid_request", "Bad JSON.");
	}
	else p = new URLSearchParams(await req.text());
	const grant = p.get("grant_type");
	if (grant === "authorization_code") {
		const code = await verify(p.get("code") ?? "", secret);
		if (!code || code.t !== "code") return oauthError("invalid_grant", "Code is invalid or expired.");
		if (p.get("client_id") && p.get("client_id") !== code.cid) return oauthError("invalid_grant", "client_id mismatch.");
		if (p.get("redirect_uri") && p.get("redirect_uri") !== code.ru) return oauthError("invalid_grant", "redirect_uri mismatch.");
		const v = p.get("code_verifier") ?? "";
		if (v.length < 43 || v.length > 128 || await s256(v) !== code.cc) return oauthError("invalid_grant", "PKCE verification failed.");
		return issue(code.cid, secret);
	}
	if (grant === "refresh_token") {
		const r = await verify(p.get("refresh_token") ?? "", secret);
		if (!r || r.t !== "rt") return oauthError("invalid_grant", "Refresh token is invalid or expired.");
		return issue(r.cid, secret);
	}
	return oauthError("unsupported_grant_type", "Use authorization_code or refresh_token.");
}
/** True if the request carries a valid access token. */
async function hasValidToken(req, secret) {
	const m = /^Bearer\s+(\S+)$/i.exec(req.headers.get("authorization") ?? "");
	if (!m) return false;
	const p = await verify(m[1], secret);
	return !!p && p.t === "at";
}
const unauthorized = (origin, invalid = false) => new Response(JSON.stringify({
	jsonrpc: "2.0",
	id: null,
	error: {
		code: -32001,
		message: "Authorization required. Connect through OAuth."
	}
}), {
	status: 401,
	headers: {
		"content-type": "application/json",
		"www-authenticate": `Bearer resource_metadata="${origin}/.well-known/oauth-protected-resource"${invalid ? ", error=\"invalid_token\"" : ""}`,
		"cache-control": "no-store",
		...CORS
	}
});
const json = jsonRes;
// server/mcp-handler.ts
const secret = typeof process !== "undefined" && process.env?.MCP_OAUTH_SECRET || void 0;
var mcp_handler_default = { async fetch(req) {
	const route = new URL(req.url).searchParams.get("route") ?? "mcp";
	const origin = originOf(req);
	if (req.method === "OPTIONS") return new Response(null, {
		status: 204,
		headers: cors
	});
	try {
		switch (route) {
			case "prm": return json(protectedResourceMetadata(origin), 200, { "cache-control": "public, max-age=300" });
			case "asm": return json(authServerMetadata(origin), 200, { "cache-control": "public, max-age=300" });
			case "register": return req.method === "POST" ? await register(req, secret) : json({ error: "invalid_request" }, 405);
			case "authorize": return await authorize(req, secret);
			case "token": return await token(req, secret);
		}
	} catch (e) {
		return json({
			error: "server_error",
			error_description: e.message
		}, 500);
	}
	if (req.method === "GET") return new Response("PCBx2energy MCP server. POST JSON-RPC here (Streamable HTTP). Authorization: OAuth 2.1 (see /.well-known/oauth-protected-resource).", {
		status: 405,
		headers: {
			allow: "POST",
			...cors
		}
	});
	if (req.method !== "POST") return new Response("Method not allowed", {
		status: 405,
		headers: cors
	});
	if (!await hasValidToken(req, secret)) return unauthorized(origin, !!req.headers.get("authorization"));
	const raw = await req.text();
	if (raw.length > 7e5) return json({
		jsonrpc: "2.0",
		id: null,
		error: {
			code: -32600,
			message: "Request too large"
		}
	}, 413);
	let body;
	try {
		body = JSON.parse(raw);
	} catch {
		return json({
			jsonrpc: "2.0",
			id: null,
			error: {
				code: -32700,
				message: "Parse error"
			}
		}, 400);
	}
	if (Array.isArray(body)) {
		const out = (await Promise.all(body.slice(0, 20).map((m) => handleRpc(m)))).filter(Boolean);
		return out.length ? json(out) : new Response(null, {
			status: 202,
			headers: cors
		});
	}
	const res = await handleRpc(body);
	return res ? json(res) : new Response(null, {
		status: 202,
		headers: cors
	});
} };
export { mcp_handler_default as default };
