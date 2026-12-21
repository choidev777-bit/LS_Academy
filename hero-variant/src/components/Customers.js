// UI component adapted from the public Swarm AI demo.
import * as JSX from "react/jsx-runtime";
import * as React from "react";
import { ArrowsUI } from "./Arrows.js";
import * as Motion from "motion/react";
import { useInView } from "motion/react";
const ViewportAPI = { f: useInView };
import { TabStateUI } from "./Tabs.js";
import { TabRefsUI } from "./Tabs.js";
import { TabGroupUI } from "./Tabs.js";
import { TabPropsUI } from "./Tabs.js";
import { PortalUI } from "./Tabs.js";
import { DirectionUI } from "./Tabs.js";
import { FocusUI } from "./Tabs.js";
import { SlotUI } from "./Tabs.js";
import { ClassesUI } from "./Classes.js";
export let CustomersUI;
const masks={"tracecloud.svg":"data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA4OCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNODIuMDAwMyAyNi4wMDA0SDcyLjAwMDNWMjAuMDAwNEM3Mi4wMDAzIDE4LjAyMjggNzEuNDEzNSAxNi4wODkyIDcwLjMxNDggMTQuNDQ0OEM2OS4yMTYxIDEyLjgwMDUgNjcuNjU0NSAxMS41MTgxIDY1LjgyNzUgMTAuNzYxMkM2NC4wMDA0IDEwLjAwNDUgNjEuOTg4NyA5LjgwNzExIDYwLjA0OTIgMTAuMTkyOEM1OC4xMDk4IDEwLjU3ODggNTYuMzI3MyAxMS41MzEgNTQuOTI5IDEyLjkyOTJDNTMuNTMwOCAxNC4zMjc1IDUyLjU3ODYgMTYuMTA5OCA1Mi4xOTI3IDE4LjA0OTNDNTEuODA3IDE5Ljk4ODkgNTIuMDA0MyAyMi4wMDA1IDUyLjc2MTEgMjMuODI3NkM1My41MTc5IDI1LjY1NDYgNTQuODAwNCAyNy4yMTYyIDU2LjQ0NDcgMjguMzE0OUM1OC4wODg5IDI5LjQxMzUgNjAuMDIyOCAzMC4wMDAzIDYyLjAwMDMgMzAuMDAwNEg4OC4wMDAzVjQwLjAwMDVINjIuMDAwM0M1OC4wNDUgNDAuMDAwMyA1NC4xNzc4IDM4LjgyNjggNTAuODg5IDM2LjYyOTRDNDcuNjAwMyAzNC40MzE4IDQ1LjAzNjUgMzEuMzA4IDQzLjUyMjggMjcuNjUzOEM0Mi4zNzk1IDI0Ljg5MzUgNDIuNDU5MSAyMS41NjQ0IDQwLjgyMDYgMTkuMTExOEM0MC4wNTE2IDE3Ljk2MDggMzguOTU3OSAxNy4wNjM1IDM3LjY3OSAxNi41MzM3QzM2LjQwMDMgMTYuMDA0MSAzNC45OTI2IDE1Ljg2NTMgMzMuNjM1MSAxNi4xMzUyQzMyLjI3NzUgMTYuNDA1NCAzMS4wMjg5IDE3LjA3MTUgMzAuMDUwMSAxOC4wNTAzQzI5LjA3MTQgMTkuMDI5MSAyOC40MDUyIDIwLjI3NzYgMjguMTM1MSAyMS42MzUyQzI3Ljg2NTIgMjIuOTkyOCAyOC4wMDM4IDI0LjQwMDMgMjguNTMzNSAyNS42NzkyQzI5LjA2MzMgMjYuOTU4IDI5Ljk2MDcgMjguMDUxNyAzMS4xMTE3IDI4LjgyMDhDMzIuMjYyNSAyOS41ODk2IDMzLjYxNjIgMzAuMDAwMyAzNS4wMDAzIDMwLjAwMDRINDAuMTg0OUM0Mi4wMzQxIDM0LjAzNDQgNDQuOTY4MiAzNy40ODM4IDQ4LjY2NzMgMzkuOTU1NUM0OC42ODk5IDM5Ljk3MDYgNDguNzEzIDM5Ljk4NTQgNDguNzM1NyA0MC4wMDA1SDM1LjAwMDNDMzEuNjM4NCA0MC4wMDAzIDI4LjM1MTQgMzkuMDAyOSAyNS41NTYgMzcuMTM1MkMyMi43NjA2IDM1LjI2NzMgMjAuNTgxIDMyLjYxMjQgMTkuMjk0MyAyOS41MDYzQzE4LjUwMTUgMjcuNTkyNCAxOC40MjkyIDI1LjQyNzMgMTcuMzI2NSAyMy43NzY4QzE2Ljg4NzEgMjMuMTE5NCAxNi4yNjExIDIyLjYwNjggMTUuNTMwNiAyMi4zMDQyQzE0LjggMjIuMDAxNyAxMy45OTU2IDIxLjkyMjQgMTMuMjIwMSAyMi4wNzY2QzEyLjQ0NDQgMjIuMjMxIDExLjczMTUgMjIuNjEyMiAxMS4xNzIyIDIzLjE3MTNDMTAuNjEyOSAyMy43MzA2IDEwLjIzMTkgMjQuNDQzNSAxMC4wNzc1IDI1LjIxOTJDOS45MjMyIDI1Ljk5NDggMTAuMDAyNiAyNi43OTkxIDEwLjMwNSAyNy41Mjk3QzEwLjYwNzcgMjguMjYwNCAxMS4xMjAyIDI4Ljg4NjIgMTEuNzc3NyAyOS4zMjU2QzEyLjQzNTMgMjkuNzY1IDEzLjIwOTQgMjkuOTk5NCAxNC4wMDAzIDI5Ljk5OTVMMTUuMjA1NCAzMC4wMDA0QzE1LjMyODUgMzAuMzQ4NSAxNS40NTgyIDMwLjY5NTMgMTUuNTk5OSAzMS4wMzc2QzE3LjA4NjYgMzQuNjI2MSAxOS41Mzc4IDM3LjcyNjcgMjIuNjczMiA0MC4wMDA1SDE0LjAwMDNDMTEuMjMxNiA0MC4wMDA0IDguNTI0MTMgMzkuMTc4MyA2LjIyMjAxIDM3LjY0MDFDMy45MjAwOSAzNi4xMDE4IDIuMTI1MjggMzMuOTE0NyAxLjA2NTc2IDMxLjM1NjlDMC4wMDYzODk4NiAyOC43OTg5IC0wLjI3MTI1OSAyNS45ODM1IDAuMjY4ODgxIDIzLjI2OEMwLjgwOTE0OSAyMC41NTI1IDIuMTQzMTIgMTguMDU3OSA0LjEwMDkxIDE2LjEwMDFDNi4wNTg3MiAxNC4xNDI0IDguNTUzNDEgMTIuODA4MiAxMS4yNjg5IDEyLjI2OEMxMy45ODQyIDExLjcyOCAxNi43OTk5IDEyLjAwNTYgMTkuMzU3NyAxMy4wNjQ5QzE5LjgzNTMgMTMuMjYyNyAyMC4zMDA0IDEzLjQ4NzIgMjAuNzUwMyAxMy43MzQ4QzIxLjM5MyAxMi43NDY2IDIyLjEzODEgMTEuODIxNyAyMi45Nzk4IDEwLjk3OTlDMjUuMzU3MSA4LjYwMjcxIDI4LjM4NjYgNi45ODI2MiAzMS42ODM5IDYuMzI2NjJDMzQuOTgxMyA1LjY3MDg2IDM4LjQwMDEgNi4wMDc5IDQxLjUwNjIgNy4yOTQzOUM0Mi43ODU0IDcuODI0MzIgNDMuOTg3NSA4LjUwNzM1IDQ1LjA5MDIgOS4zMjA3NkM0NS44Nzc0IDguMDczNzkgNDYuODA0NCA2LjkxMTMgNDcuODU3NyA1Ljg1Nzg3QzUwLjY1NDYgMy4wNjEwOCA1NC4yMTk3IDEuMTU2OTcgNTguMDk5IDAuMzg1MjE0QzYxLjk3ODEgLTAuMzg2MjUgNjUuOTk5NSAwLjAwOTQ2MTI4IDY5LjY1MzYgMS41MjI5MUM3My4zMDc5IDMuMDM2NjQgNzYuNDMxNyA1LjYwMDM3IDc4LjYyOTIgOC44ODkxMkM4MC44MjY3IDEyLjE3OCA4Mi4wMDAzIDE2LjA0NDkgODIuMDAwMyAyMC4wMDA0VjI2LjAwMDRaIiBmaWxsPSIjZmZmIi8+PHBhdGggZD0iTTg4LjAwMDYgM0M4OC4wMDA2IDQuNjU2ODUgODYuNjU3NSA2IDg1LjAwMDYgNkM4My4zNDM4IDYgODIuMDAwNiA0LjY1Njg1IDgyLjAwMDYgM0M4Mi4wMDA2IDEuMzQzMTUgODMuMzQzOCAwIDg1LjAwMDYgMEM4Ni42NTc1IDAgODguMDAwNiAxLjM0MzE1IDg4LjAwMDYgM1oiIGZpbGw9IiNmZmYiLz48L3N2Zz4K","bocero.svg":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0OSIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDQ5IDQwIiBmaWxsPSJub25lIj48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTE3IDBDMTcuNTUyMyAwIDE4IDAuNDQ3NzE1IDE4IDFWOC4zOTY0OEMxOCA4LjYxOTE4IDE4LjI2OTMgOC43MzA3IDE4LjQyNjggOC41NzMyNEwyNi40MTQxIDAuNTg1OTM4QzI2Ljc4OTEgMC4yMTA5MzYgMjcuMjk3OCA3Ljk3OTM4ZS0wNSAyNy44MjgxIDBIMzYuNTg1OUMzNi44NTExIDQuMDQwMTllLTA1IDM3LjEwNTUgMC4xMDU0NjggMzcuMjkzIDAuMjkyOTY5TDQwLjI5MyAzLjI5Mjk3QzQwLjY4MzQgMy42ODM0NyA0MC42ODM0IDQuMzE2NTMgNDAuMjkzIDQuNzA3MDNMMzYuNDI2OCA4LjU3MzI0QzM2LjI2OTMgOC43MzA3MyAzNi4zODA4IDguOTk5OTcgMzYuNjAzNSA5SDQ0LjU4NTlDNDQuODUxMSA5LjAwMDA0IDQ1LjEwNTUgOS4xMDU0NyA0NS4yOTMgOS4yOTI5N0w0OC4yOTMgMTIuMjkzQzQ4LjY4MzQgMTIuNjgzNSA0OC42ODM0IDEzLjMxNjUgNDguMjkzIDEzLjcwN0w0NC4zNTM1IDE3LjY0NjVDNDQuMTU4MyAxNy44NDE3IDQ0LjE1ODMgMTguMTU4MyA0NC4zNTM1IDE4LjM1MzVMNDcuNTg1OSAyMS41ODU5QzQ4LjQ5MTQgMjIuNDkxNCA0OSAyMy43MTk1IDQ5IDI1QzQ5IDI2LjI4MDUgNDguNDkxMyAyNy41MDg2IDQ3LjU4NTkgMjguNDE0MUwzNi41ODU5IDM5LjQxNDFDMzYuMjEwOSAzOS43ODkxIDM1LjcwMjIgMzkuOTk5OSAzNS4xNzE5IDQwSDMyQzMxLjQ0NzcgNDAgMzEgMzkuNTUyMyAzMSAzOVYzMS42MDM1QzMxIDMxLjM4MDggMzAuNzMwNyAzMS4yNjkzIDMwLjU3MzIgMzEuNDI2OEwyMi41ODU5IDM5LjQxNDFDMjIuMjEwOSAzOS43ODkxIDIxLjcwMjIgMzkuOTk5OSAyMS4xNzE5IDQwSDEyLjQxNDFDMTIuMTQ4OSA0MCAxMS44OTQ1IDM5Ljg5NDUgMTEuNzA3IDM5LjcwN0w4LjcwNzAzIDM2LjcwN0M4LjMxNjYxIDM2LjMxNjUgOC4zMTY2MSAzNS42ODM1IDguNzA3MDMgMzUuMjkzTDEyLjU3MzIgMzEuNDI2OEMxMi43MzA3IDMxLjI2OTMgMTIuNjE5MiAzMSAxMi4zOTY1IDMxSDQuNDE0MDZDNC4xNDg5IDMxIDMuODk0NTMgMzAuODk0NSAzLjcwNzAzIDMwLjcwN0wwLjcwNzAzMSAyNy43MDdDMC4zMTY2MDYgMjcuMzE2NSAwLjMxNjYwNyAyNi42ODM1IDAuNzA3MDMxIDI2LjI5M0w0LjY0NjQ4IDIyLjM1MzVDNC44NDE3IDIyLjE1ODMgNC44NDE3IDIxLjg0MTcgNC42NDY0OCAyMS42NDY1TDEuNDE0MDYgMTguNDE0MUMwLjUwODY1MiAxNy41MDg2IDAgMTYuMjgwNSAwIDE1QzAgMTMuNzE5NSAwLjUwODY1MSAxMi40OTE0IDEuNDE0MDYgMTEuNTg1OUwxMi40MTQxIDAuNTg1OTM4QzEyLjc4OTEgMC4yMTA5MzYgMTMuMjk3OCA4LjAwNDYzZS0wNSAxMy44MjgxIDBIMTdaTTIwLjA3MTMgOUMxOC43NDUyIDkgMTcuNDcyOCA5LjUyNzE2IDE2LjUzNTIgMTAuNDY0OEw1Ljg1MzUyIDIxLjE0NjVDNS41Mzg2MSAyMS40NjE1IDUuNzYxNjUgMjEuOTk5OSA2LjIwNzAzIDIySDIwLjc5M0MyMS4yMzgzIDIyLjAwMDEgMjEuNDYxMyAyMi41Mzg2IDIxLjE0NjUgMjIuODUzNUwxMy44NTM1IDMwLjE0NjVDMTMuNTM4NiAzMC40NjE1IDEzLjc2MTYgMzAuOTk5OSAxNC4yMDcgMzFIMjguOTI4N0MzMC4yNTQ4IDMxIDMxLjUyNzIgMzAuNDcyOCAzMi40NjQ4IDI5LjUzNTJMNDMuMTQ2NSAxOC44NTM1QzQzLjQ0MTcgMTguNTU4MyA0My4yNjQyIDE4LjA2NjMgNDIuODc0IDE4LjAwNTlMNDIuNzkzIDE4SDI4LjIwN0MyNy43NjE2IDE4IDI3LjUzODYgMTcuNDYxNSAyNy44NTM1IDE3LjE0NjVMMzUuMTQ2NSA5Ljg1MzUyQzM1LjQ2MTQgOS41Mzg1NSAzNS4yMzg0IDkuMDAwMDYgMzQuNzkzIDlIMjAuMDcxM1oiIGZpbGw9IiNmZmYiLz48L3N2Zz4K","parlo.svg":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDQwIDQwIiBmaWxsPSJub25lIj48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTIwIDBDMjcuNDc2OCAwIDMxLjIxNTQgLTAuMDAwMjA0OTIxIDM0IDEuNjA3NDJDMzUuODI0MiAyLjY2MDY0IDM3LjMzOTQgNC4xNzU3NyAzOC4zOTI2IDZDNDAuMDAwMiA4Ljc4NDYgNDAgMTIuNTIzMiA0MCAyMEM0MCAyNy40NzY4IDQwLjAwMDIgMzEuMjE1NCAzOC4zOTI2IDM0QzM3LjMzOTQgMzUuODI0MiAzNS44MjQyIDM3LjMzOTQgMzQgMzguMzkyNkMzMS4yMTU0IDQwLjAwMDIgMjcuNDc2OCA0MCAyMCA0MEMxMi41MjMyIDQwIDguNzg0NiA0MC4wMDAyIDYgMzguMzkyNkM0LjE3NTc3IDM3LjMzOTQgMi42NjA2NCAzNS44MjQyIDEuNjA3NDIgMzRDLTAuMDAwMjA0OTIxIDMxLjIxNTQgMCAyNy40NzY4IDAgMjBDMCAxMi41MjMyIC0wLjAwMDIwNDkyMSA4Ljc4NDYgMS42MDc0MiA2QzIuNjYwNjQgNC4xNzU3NyA0LjE3NTc3IDIuNjYwNjQgNiAxLjYwNzQyQzguNzg0NiAtMC4wMDAyMDQ5MjEgMTIuNTIzMiAwIDIwIDBaTTIyIDRDMTMuMTYzNCA0IDYgMTEuMTYzNCA2IDIwQzYgMjguODM2NiAxMy4xNjM0IDM2IDIyIDM2QzMwLjgzNjYgMzYgMzggMjguODM2NiAzOCAyMEMzOCAxMS4xNjM0IDMwLjgzNjYgNCAyMiA0WiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0zNiAyMEMzNiAyNS41MjI4IDMxLjUyMjggMzAgMjYgMzBDMjAuNDc3MiAzMCAxNiAyNS41MjI4IDE2IDIwQzE2IDE0LjQ3NzIgMjAuNDc3MiAxMCAyNiAxMEMzMS41MjI4IDEwIDM2IDE0LjQ3NzIgMzYgMjBaIiBmaWxsPSIjZmZmIi8+PC9zdmc+Cg==","meridian.svg":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MyIgaGVpZ2h0PSI0MSIgdmlld0JveD0iMCAwIDQzIDQxIiBmaWxsPSJub25lIj48Zz48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTIzLjgwNTQgOS4wNDg4M0MyMi40MzQ2IDkuMDQ4ODMgMjEuMDc3MiA5LjMxODYzIDE5LjgxMDcgOS44NDI3N0MxOC41NDQzIDEwLjM2NjkgMTcuMzkzNSAxMS4xMzUxIDE2LjQyNDMgMTIuMTAzN0MxNS40NTQ5IDEzLjA3MjEgMTQuNjg2IDE0LjIyMTkgMTQuMTYxNCAxNS40ODczQzEzLjY5NDkgMTYuNjEyNyAxMy40Mjk3IDE3LjgwOTkgMTMuMzc2OCAxOS4wMjQ2QzEzLjM2NDYgMTkuMzAyNiAxMy4yMDk4IDE5LjU1NzEgMTIuOTYxMiAxOS42ODEyTDkuNTk3MTIgMjEuMzYxOUM5LjM0ODUzIDIxLjQ4NjEgOS4xODkyMSAyMS43NDA1IDkuMjAxMzMgMjIuMDE4NkM5LjI1NDI5IDIzLjIzMzIgOS41MTk0NyAyNC40MzA0IDkuOTg2MDIgMjUuNTU1OEMxMC41MTA2IDI2LjgyMTIgMTEuMjc5NSAyNy45NzEgMTIuMjQ4OCAyOC45Mzk1QzEzLjIxODEgMjkuOTA4IDE0LjM2ODkgMzAuNjc2MiAxNS42MzUzIDMxLjIwMDRDMTYuOTAxOCAzMS43MjQ1IDE4LjI1OTIgMzEuOTk0MyAxOS42MyAzMS45OTQzQzIxLjAwMDggMzEuOTk0MyAyMi4zNTgyIDMxLjcyNDUgMjMuNjI0NyAzMS4yMDA0QzI0Ljg5MTEgMzAuNjc2MiAyNi4wNDE5IDI5LjkwOCAyNy4wMTEyIDI4LjkzOTVDMjcuOTgwNSAyNy45NzEgMjguNzQ5NCAyNi44MjEyIDI5LjI3NCAyNS41NTU4QzI5Ljc0MDUgMjQuNDMwNCAzMC4wMDU3IDIzLjIzMzIgMzAuMDU4NyAyMi4wMTg2QzMwLjA3MDggMjEuNzQwNSAzMC4yMjU2IDIxLjQ4NjEgMzAuNDc0MiAyMS4zNjE5TDMzLjgzODMgMTkuNjgxMkMzNC4wODY5IDE5LjU1NzEgMzQuMjQ2MiAxOS4zMDI2IDM0LjIzNDEgMTkuMDI0NkMzNC4xODExIDE3LjgwOTkgMzMuOTE1OSAxNi42MTI3IDMzLjQ0OTQgMTUuNDg3M0MzMi45MjQ4IDE0LjIyMTkgMzIuMTU1OSAxMy4wNzIxIDMxLjE4NjYgMTIuMTAzN0MzMC4yMTczIDExLjEzNTEgMjkuMDY2NiAxMC4zNjY5IDI3LjgwMDEgOS44NDI3N0MyNi41MzM2IDkuMzE4NjMgMjUuMTc2MiA5LjA0ODgzIDIzLjgwNTQgOS4wNDg4M1pNMjguNjI3NCAxNy40ODNDMjguODMxNiAxNy45NzU1IDI4Ljk1ODcgMTguNDk1NiAyOS4wMDQ5IDE5LjAyNUMyOS4wMjkxIDE5LjMwMjIgMjguODY3NiAxOS41NTcxIDI4LjYxOSAxOS42ODEyTDI1LjI1NDkgMjEuMzYxOUMyNS4wMDY0IDIxLjQ4NjEgMjQuODUzNyAyMS43NDA5IDI0LjgyOTUgMjIuMDE4MUMyNC43ODMyIDIyLjU0NzUgMjQuNjU2MiAyMy4wNjc2IDI0LjQ1MiAyMy41NjAyQzI0LjE4OTcgMjQuMTkyOSAyMy44MDUyIDI0Ljc2NzggMjMuMzIwNiAyNS4yNTJDMjIuODM1OSAyNS43MzYyIDIyLjI2MDUgMjYuMTIwNCAyMS42MjczIDI2LjM4MjRDMjAuOTk0MSAyNi42NDQ1IDIwLjMxNTQgMjYuNzc5NCAxOS42MyAyNi43Nzk0QzE4Ljk0NDYgMjYuNzc5NCAxOC4yNjU5IDI2LjY0NDUgMTcuNjMyNyAyNi4zODI0QzE2Ljk5OTQgMjYuMTIwNCAxNi40MjQxIDI1LjczNjIgMTUuOTM5NCAyNS4yNTJDMTUuNDU0OCAyNC43Njc4IDE1LjA3MDMgMjQuMTkyOSAxNC44MDggMjMuNTYwMkMxNC42MDM4IDIzLjA2NzYgMTQuNDc2OCAyMi41NDc1IDE0LjQzMDUgMjIuMDE4MUMxNC40MDYzIDIxLjc0MDkgMTQuNTY3OCAyMS40ODYxIDE0LjgxNjQgMjEuMzYxOUwxOC4xODA1IDE5LjY4MTJDMTguNDI5IDE5LjU1NzEgMTguNTgxNyAxOS4zMDIyIDE4LjYwNTkgMTkuMDI1QzE4LjY1MjIgMTguNDk1NiAxOC43NzkyIDE3Ljk3NTUgMTguOTgzNCAxNy40ODNDMTkuMjQ1NyAxNi44NTAzIDE5LjYzMDIgMTYuMjc1NCAyMC4xMTQ4IDE1Ljc5MTFDMjAuNTk5NSAxNS4zMDY5IDIxLjE3NDkgMTQuOTIyNyAyMS44MDgxIDE0LjY2MDdDMjIuNDQxMyAxNC4zOTg2IDIzLjEyIDE0LjI2MzcgMjMuODA1NCAxNC4yNjM3QzI0LjQ5MDggMTQuMjYzNyAyNS4xNjk1IDE0LjM5ODYgMjUuODAyNyAxNC42NjA3QzI2LjQzNiAxNC45MjI3IDI3LjAxMTMgMTUuMzA2OSAyNy40OTYgMTUuNzkxMUMyNy45ODA3IDE2LjI3NTQgMjguMzY1MSAxNi44NTAzIDI4LjYyNzQgMTcuNDgzWiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMjMuODA1NSAwLjcwNTAxN0MyMS4zMzggMC43MDUwMTcgMTguODk0NyAxLjE5MDYxIDE2LjYxNTEgMi4xMzQwN0MxNC4zMzU0IDMuMDc3NTMgMTIuMjY0MSA0LjQ2MDM5IDEwLjUxOTQgNi4yMDM2NkM4Ljc3NDYyIDcuOTQ2OTYgNy4zOTA2MSAxMC4wMTY1IDYuNDQ2MzQgMTIuMjk0MkM1LjU2MDA5IDE0LjQzMiA1LjA3NzUzIDE2LjcxMzggNS4wMjE1NyAxOS4wMjQ0QzUuMDE0ODMgMTkuMzAyNiA0Ljg1ODk4IDE5LjU1NzEgNC42MTA0IDE5LjY4MTJMMS4yNDYzMSAyMS4zNjE5QzAuOTk3NzQ1IDIxLjQ4NiAwLjgzOTQxNyAyMS43NDA0IDAuODQ2MTU0IDIyLjAxODZDMC45MDIxMSAyNC4zMjkyIDEuMzg0NjcgMjYuNjExMSAyLjI3MDkyIDI4Ljc0ODhDMy4yMTUxNyAzMS4wMjY2IDQuNTk5MTkgMzMuMDk2MSA2LjM0MzkzIDM0LjgzOTRDOC4wODg3MSAzNi41ODI3IDEwLjE2IDM3Ljk2NTcgMTIuNDM5NyAzOC45MDg4QzE0LjcxOTMgMzkuODUyMyAxNy4xNjI2IDQwLjMzODIgMTkuNjMwMSA0MC4zMzgyQzIyLjA5NzUgNDAuMzM4MiAyNC41NDA4IDM5Ljg1MjMgMjYuODIwNSAzOC45MDg4QzI5LjEwMDEgMzcuOTY1NyAzMS4xNzE0IDM2LjU4MjcgMzIuOTE2MiAzNC44Mzk0QzM0LjY2MDkgMzMuMDk2MSAzNi4wNDUgMzEuMDI2NiAzNi45ODkyIDI4Ljc0ODhDMzcuODc1NiAyNi42MTExIDM4LjM1OCAyNC4zMjkyIDM4LjQxNCAyMi4wMTg2QzM4LjQyMDYgMjEuNzQwNCAzOC41NzY2IDIxLjQ4NiAzOC44MjQ5IDIxLjM2MTlMNDIuMTg5MSAxOS42ODEyQzQyLjQzNzggMTkuNTU3MSA0Mi41OTYgMTkuMzAyNiA0Mi41ODk0IDE5LjAyNDRDNDIuNTMzNCAxNi43MTM4IDQyLjA1MSAxNC40MzIgNDEuMTY0NiAxMi4yOTQyQzQwLjIyMDQgMTAuMDE2NSAzOC44MzYzIDcuOTQ2OTYgMzcuMDkxNiA2LjIwMzY2QzM1LjM0NjggNC40NjAzOSAzMy4yNzU1IDMuMDc3NTMgMzAuOTk1OSAyLjEzNDA3QzI4LjcxNjIgMS4xOTA2MSAyNi4yNzI5IDAuNzA1MDE3IDIzLjgwNTUgMC43MDUwMTdaTTMzLjE5MjYgMjIuMDE4NkMzMy4yMDE5IDIxLjc0MDUgMzMuMzU3MyAyMS40ODYgMzMuNjA1OCAyMS4zNjE5TDM2Ljk2OTkgMTkuNjgxMkMzNy4yMTg1IDE5LjU1NzEgMzcuMzc3NSAxOS4zMDI2IDM3LjM2NzkgMTkuMDI0NUMzNy4zMTM0IDE3LjM5ODggMzYuOTY2NiAxNS43OTQ5IDM2LjM0MjYgMTQuMjg5OUMzNS42NjA3IDEyLjY0NDkgMzQuNjYxMSAxMS4xNTAyIDMzLjQwMSA5Ljg5MTE0QzMyLjE0MDkgOC42MzIxIDMwLjY0NDkgNy42MzMzOCAyOC45OTg1IDYuOTUxOTlDMjcuMzUyMSA2LjI3MDU5IDI1LjU4NzUgNS45MTk4OCAyMy44MDU1IDUuOTE5ODhDMjIuMDIzNCA1LjkxOTg4IDIwLjI1ODggNi4yNzA1OSAxOC42MTI0IDYuOTUxOTlDMTYuOTY2IDcuNjMzMzggMTUuNDcgOC42MzIxIDE0LjIxIDkuODkxMTRDMTIuOTQ5OSAxMS4xNTAyIDExLjk1MDMgMTIuNjQ0OSAxMS4yNjgzIDE0LjI4OTlDMTAuNjQ0NCAxNS43OTQ5IDEwLjI5NzUgMTcuMzk4OCAxMC4yNDMgMTkuMDI0NUMxMC4yMzM2IDE5LjMwMjYgMTAuMDc4MyAxOS41NTcxIDkuODI5NjggMTkuNjgxMkw2LjQ2NTYxIDIxLjM2MTlDNi4yMTcwMiAyMS40ODYgNi4wNTgyMSAyMS43NDA1IDYuMDY3NTUgMjIuMDE4NkM2LjEyMjA1IDIzLjY0NDIgNi40Njg5OCAyNS4yNDgxIDcuMDkyOTEgMjYuNzUzMkM3Ljc3NDg2IDI4LjM5ODIgOC43NzQ0MyAyOS44OTI5IDEwLjAzNDUgMzEuMTUxOUMxMS4yOTQ2IDMyLjQxMSAxMi43OTA2IDMzLjQwOTcgMTQuNDM3IDM0LjA5MTFDMTYuMDgzNCAzNC43NzI1IDE3Ljg0OCAzNS4xMjMyIDE5LjYzMDEgMzUuMTIzMkMyMS40MTIxIDM1LjEyMzIgMjMuMTc2NyAzNC43NzI1IDI0LjgyMzEgMzQuMDkxMUMyNi40Njk1IDMzLjQwOTcgMjcuOTY1NSAzMi40MTEgMjkuMjI1NiAzMS4xNTE5QzMwLjQ4NTcgMjkuODkyOSAzMS40ODUyIDI4LjM5ODIgMzIuMTY3MiAyNi43NTMyQzMyLjc5MTIgMjUuMjQ4MSAzMy4xMzgxIDIzLjY0NDIgMzMuMTkyNiAyMi4wMTg2WiIgZmlsbD0iI2ZmZiIvPjxnPjxwYXRoIGQ9Ik00Mi41ODk0IDE5LjA1MzZIMzcuMzY4M0MzNy4zNjYxIDE5LjMyMDMgMzcuMjA5NyAxOS41NjE0IDM2Ljk3IDE5LjY4MTJMMzMuNjA1OCAyMS4zNjE5QzMzLjM2NiAyMS40ODE3IDMzLjIxMjkgMjEuNzIyOCAzMy4xOTQxIDIxLjk4OTRIMzguNDE1MUMzOC40MzE5IDIxLjcyMjggMzguNTg1NCAyMS40ODE3IDM4LjgyNTMgMjEuMzYxOUw0Mi4xODk0IDE5LjY4MTJDNDIuNDI5IDE5LjU2MTQgNDIuNTg1IDE5LjMyMDQgNDIuNTg5NCAxOS4wNTM2WiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0wLjg0NjA2OSAyMS45ODk0SDYuMDY3MjFDNi4wNjk0OSAyMS43MjI4IDYuMjI1NzcgMjEuNDgxNyA2LjQ2NTYgMjEuMzYxOUw5LjgyOTcxIDE5LjY4MTJDMTAuMDY5NiAxOS41NjE0IDEwLjIyMjYgMTkuMzIwMyAxMC4yNDE1IDE5LjA1MzZINS4wMjAzMkM1LjAwMzggMTkuMzIwNCA0Ljg1MDI2IDE5LjU2MTQgNC42MTA0MyAxOS42ODEyTDEuMjQ2MzMgMjEuMzYxOUMxLjAwNjQ5IDIxLjQ4MTcgMC44NTA2NjQgMjEuNzIyOCAwLjg0NjA2OSAyMS45ODk0WiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0xMy4zNzUxIDE5LjA1MzZDMTMuMzUzOCAxOS4zMjAyIDEzLjIwMTIgMTkuNTYxNCAxMi45NjEzIDE5LjY4MTJMOS41OTcyMSAyMS4zNjE5QzkuMzU3MzUgMjEuNDgxNyA5LjIwMDU5IDIxLjcyMjkgOS4yMDA4MSAyMS45ODk0SDE0LjQyODhDMTQuNDE3NyAyMS43MjM0IDE0LjU3NjUgMjEuNDgxOCAxNC44MTY1IDIxLjM2MTlMMTguMTgwNiAxOS42ODEyQzE4LjQyMDYgMTkuNTYxNCAxOC41NzExIDE5LjMxOTcgMTguNjAzMSAxOS4wNTM2SDEzLjM3NTFaIiBmaWxsPSIjZmZmIi8+PHBhdGggZD0iTTI5LjAwNjggMTkuMDUzNkMyOS4wMTc5IDE5LjMxOTcgMjguODU5MSAxOS41NjE0IDI4LjYxOTEgMTkuNjgxMkwyNS4yNTUgMjEuMzYxOUMyNS4wMTUgMjEuNDgxOCAyNC44NjQ0IDIxLjcyMzQgMjQuODMyNSAyMS45ODk0SDMwLjA2MDVDMzAuMDgxOCAyMS43MjI5IDMwLjIzNDQgMjEuNDgxNyAzMC40NzQyIDIxLjM2MTlMMzMuODM4NCAxOS42ODEyQzM0LjA3ODIgMTkuNTYxNCAzNC4yMzUgMTkuMzIwMiAzNC4yMzQ4IDE5LjA1MzZIMjkuMDA2OFoiIGZpbGw9IiNmZmYiLz48L2c+PC9nPjwvc3ZnPg==","synnax.svg":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1MSIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDUxIDQwIiBmaWxsPSJub25lIj48Zz48cGF0aCBkPSJNMTIuNDQ2IDBMMjIuNzgwMSA4LjgyODg3QzIzLjM5MzYgOS4zNTMwMiAyMy43NDczIDEwLjEyMjIgMjMuNzQ3MyAxMC45MzIzVjE3LjU4NjJMMTMuNDEzMSA4Ljc1NzM0QzEyLjc5OTYgOC4yMzMxOSAxMi40NDYgNy40NjQgMTIuNDQ2IDYuNjUzODZWMFoiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNMTIuNDQ2IDQwTDIyLjc4MDEgMzEuMTcxMUMyMy4zOTM2IDMwLjY0NyAyMy43NDczIDI5Ljg3NzggMjMuNzQ3MyAyOS4wNjc3VjIyLjQxMzhMMTMuNDEzMSAzMS4yNDI3QzEyLjc5OTYgMzEuNzY2OCAxMi40NDYgMzIuNTM2IDEyLjQ0NiAzMy4zNDYxVjQwWiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0wLjExNzE4OCA5LjMxMDMzTDEwLjMxMDggMTcuOTcwNUMxMC44MDUgMTguMzkwNCAxMS40MzA4IDE4LjYyMDcgMTIuMDc3NSAxOC42MjA3SDIwLjI5ODJMMTAuMTI5NyA5Ljk2MjUyQzkuNjM1MTQgOS41NDE0IDkuMDA4MzcgOS4zMTAzMyA4LjM2MDY1IDkuMzEwMzNIMC4xMTcxODhaIiBmaWxsPSIjZmZmIi8+PHBhdGggZD0iTTAuMTE3MTg4IDMwLjY4OTdMMTAuMjQ4MSAyMi4wMzQ1QzEwLjc0MzIgMjEuNjExNSAxMS4zNzEzIDIxLjM3OTMgMTIuMDIwNiAyMS4zNzkzSDIwLjMyMjdMMTAuMTI5MSAzMC4wMzk0QzkuNjM0ODcgMzAuNDU5MyA5LjAwOTA0IDMwLjY4OTcgOC4zNjIzNiAzMC42ODk3SDAuMTE3MTg4WiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0zNy43ODg0IDBMMjcuNDU0MiA4LjgyODg3QzI2Ljg0MDcgOS4zNTMwMiAyNi40ODcxIDEwLjEyMjIgMjYuNDg3MSAxMC45MzIzVjE3LjU4NjJMMzYuODIxMiA4Ljc1NzM0QzM3LjQzNDcgOC4yMzMxOSAzNy43ODg0IDcuNDY0IDM3Ljc4ODQgNi42NTM4NlYwWiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0zNy43ODg0IDQwTDI3LjQ1NDIgMzEuMTcxMUMyNi44NDA3IDMwLjY0NyAyNi40ODcxIDI5Ljg3NzggMjYuNDg3MSAyOS4wNjc3VjIyLjQxMzhMMzYuODIxMiAzMS4yNDI3QzM3LjQzNDcgMzEuNzY2OCAzNy43ODg0IDMyLjUzNiAzNy43ODg0IDMzLjM0NjFWNDBaIiBmaWxsPSIjZmZmIi8+PHBhdGggZD0iTTUwLjExNzMgOS4zMTAzM0wzOS45MjM3IDE3Ljk3MDVDMzkuNDI5NSAxOC4zOTA0IDM4LjgwMzYgMTguNjIwNyAzOC4xNTcgMTguNjIwN0gyOS45MzYyTDQwLjEwNDggOS45NjI1MkM0MC41OTkzIDkuNTQxNCA0MS4yMjYxIDkuMzEwMzMgNDEuODczOCA5LjMxMDMzSDUwLjExNzNaIiBmaWxsPSIjZmZmIi8+PHBhdGggZD0iTTUwLjExNzIgMzAuNjg5N0wzOS45ODYzIDIyLjAzNDVDMzkuNDkxMiAyMS42MTE1IDM4Ljg2MyAyMS4zNzkzIDM4LjIxMzcgMjEuMzc5M0gyOS45MTE3TDQwLjEwNTIgMzAuMDM5NEM0MC41OTk1IDMwLjQ1OTMgNDEuMjI1MyAzMC42ODk3IDQxLjg3MiAzMC42ODk3SDUwLjExNzJaIiBmaWxsPSIjZmZmIi8+PC9nPjwvc3ZnPg==","qronos.svg":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDQwIDQwIiBmaWxsPSJub25lIj48Zz48cGF0aCBkPSJNMzMuNzI0IDM2LjU4MDlDMzcuNzQyNiAzMi41NjIyIDQwLjAwMDMgMjcuMTExOCA0MC4wMDAzIDIxLjQyODZDNDAuMDAwMyAxNS43NDU0IDM3Ljc0MjYgMTAuMjk0OSAzMy43MjQgNi4yNzYyOUMyOS43MDU0IDIuMjU3NjUgMjQuMjU0OSAxLjAyMTg4ZS0wNiAxOC41NzE3IDBDMTIuODg4NSAtMS4wMjE4OGUtMDYgNy40MzgwNyAyLjI1NzY0IDMuNDE5NDMgNi4yNzYyOEwxMC40OTA1IDEzLjM0NzNDMTEuNjA2MyAxNC40NjMxIDEzLjQwODEgMTQuNDA3NCAxNC44Mjc2IDEzLjcxODFDMTUuOTgzNiAxMy4xNTY4IDE3LjI2MjIgMTIuODU3MSAxOC41NzE3IDEyLjg1NzFDMjAuODQ1IDEyLjg1NzEgMjMuMDI1MiAxMy43NjAyIDI0LjYzMjYgMTUuMzY3N0MyNi4yNDAxIDE2Ljk3NTEgMjcuMTQzMSAxOS4xNTUzIDI3LjE0MzEgMjEuNDI4NkMyNy4xNDMxIDIyLjczODEgMjYuODQzNSAyNC4wMTY3IDI2LjI4MjIgMjUuMTcyN0MyNS41OTI5IDI2LjU5MjIgMjUuNTM3MiAyOC4zOTQgMjYuNjUyOSAyOS41MDk4TDMzLjcyNCAzNi41ODA5WiIgZmlsbD0iI2ZmZiIvPjxnPjxwYXRoIGQ9Ik0zMCA0MEgxOS41MDk4QzE3Ljk5NDMgNDAgMTYuNTQwOCAzOS4zOTggMTUuNDY5MiAzOC4zMjYzTDEuNjczNjggMjQuNTMwOEMwLjYwMjA0IDIzLjQ1OTIgMCAyMi4wMDU3IDAgMjAuNDkwMlYxMEwzMCA0MFoiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNMTAuNzE0MyAzOS45OTk5SDQuMjg1NzFDMS45MTg3OCAzOS45OTk5IDAgMzguMDgxMiAwIDM1LjcxNDJWMjkuMjg1NkwxMC43MTQzIDM5Ljk5OTlaIiBmaWxsPSIjZmZmIi8+PC9nPjwvZz48L3N2Zz4="};
var t = JSX,
  i = React,
  r = ArrowsUI;
Motion;
var n = ViewportAPI,
  a = TabStateUI,
  s = TabRefsUI,
  o = TabGroupUI,
  l = TabPropsUI,
  u = Object.defineProperty,
  h = (e, t) => u(e, "name", {
    value: t,
    configurable: !0
  });
function c(e, t) {
  return i.useReducer((e, i) => t[e][i] ?? e, e);
}
h(c, "useStateMachine");
var d = h(e => {
  let {
      present: t,
      children: r
    } = e,
    n = p(t),
    a = "function" == typeof r ? r({
      present: n.isPresent
    }) : i.Children.only(r),
    s = m(n.ref, v(a));
  return "function" == typeof r || n.isPresent ? i.cloneElement(a, {
    ref: s
  }) : null;
}, "Presence");
function p(e) {
  let [t, r] = i.useState(),
    n = i.useRef(null),
    a = i.useRef(e),
    s = i.useRef("none"),
    o = i.useRef(void 0),
    [u, d] = c(e ? "mounted" : "unmounted", {
      mounted: {
        UNMOUNT: "unmounted",
        ANIMATION_OUT: "unmountSuspended"
      },
      unmountSuspended: {
        MOUNT: "mounted",
        ANIMATION_END: "unmounted"
      },
      unmounted: {
        MOUNT: "mounted"
      }
    });
  return i.useEffect(() => {
    "mounted" === u ? (s.current = o.current ?? g(n.current), o.current = void 0) : s.current = "none";
  }, [u]), (0, l.f)(() => {
    let t = n.current,
      i = a.current;
    if (i !== e) {
      let r = s.current,
        n = g(t);
      e ? (o.current = n, d("MOUNT")) : "none" === n || t?.display === "none" ? d("UNMOUNT") : i && r !== n ? d("ANIMATION_OUT") : d("UNMOUNT"), a.current = e;
    }
  }, [e, d]), (0, l.f)(() => {
    if (t) {
      let e,
        i = t.ownerDocument.defaultView ?? window,
        r = h(r => {
          let s = g(n.current).includes(CSS.escape(r.animationName));
          if (r.target === t && s && (d("ANIMATION_END"), !a.current)) {
            let r = t.style.animationFillMode;
            t.style.animationFillMode = "forwards", e = i.setTimeout(() => {
              "forwards" === t.style.animationFillMode && (t.style.animationFillMode = r);
            });
          }
        }, "handleAnimationEnd"),
        o = h(e => {
          e.target === t && (s.current = g(n.current));
        }, "handleAnimationStart");
      return t.addEventListener("animationstart", o), t.addEventListener("animationcancel", r), t.addEventListener("animationend", r), () => {
        i.clearTimeout(e), t.removeEventListener("animationstart", o), t.removeEventListener("animationcancel", r), t.removeEventListener("animationend", r);
      };
    }
    d("ANIMATION_END");
  }, [t, d]), {
    isPresent: ["mounted", "unmountSuspended"].includes(u),
    ref: i.useCallback(e => {
      if (e) {
        let t = getComputedStyle(e);
        n.current = t, o.current = g(t);
      } else n.current = null;
      r(e);
    }, [])
  };
}
function f(e, t) {
  if ("function" == typeof e) return e(t);
  null != e && (e.current = t);
}
function m(...e) {
  let t = i.useRef(e);
  return t.current = e, i.useCallback(e => {
    let i = t.current,
      r = !1,
      n = i.map(t => {
        let i = f(t, e);
        return r || "function" != typeof i || (r = !0), i;
      });
    if (r) return () => {
      for (let e = 0; e < n.length; e++) {
        let t = n[e];
        "function" == typeof t ? t() : f(i[e], null);
      }
    };
  }, []);
}
function g(e) {
  return e?.animationName || "none";
}
function v(e) {
  let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get,
    i = t && "isReactWarning" in t && t.isReactWarning;
  return i ? e.ref : (i = (t = Object.getOwnPropertyDescriptor(e, "ref")?.get) && "isReactWarning" in t && t.isReactWarning) ? e.props.ref : e.props.ref || e.ref;
}
h(p, "usePresence"), h(f, "setRef"), h(m, "useStableComposedRefs"), h(g, "getAnimationName"), h(v, "getElementRef");
var x = PortalUI,
  _ = DirectionUI,
  y = FocusUI,
  b = SlotUI,
  M = Object.defineProperty,
  w = (e, t) => M(e, "name", {
    value: t,
    configurable: !0
  }),
  S = "Tabs",
  [E, T] = (0, s.f)(S, [o.B]),
  A = (0, o.B)(),
  [C, R] = E(S),
  N = i.forwardRef(w(function (e, i) {
    let {
        __scopeTabs: r,
        value: n,
        onValueChange: a,
        defaultValue: s,
        orientation: o = "horizontal",
        dir: l,
        activationMode: u = "automatic",
        ...h
      } = e,
      c = (0, _.f)(l),
      [d, p] = (0, y.f)({
        prop: n,
        onChange: a,
        defaultProp: s ?? "",
        caller: S
      });
    return (0, t.jsx)(C, {
      scope: r,
      baseId: (0, b.f)(),
      value: d,
      onValueChange: p,
      orientation: o,
      dir: c,
      activationMode: u,
      children: (0, t.jsx)(x.f.div, {
        dir: c,
        "data-orientation": o,
        ...h,
        ref: i
      })
    });
  }, "Tabs")),
  P = i.forwardRef(w(function (e, i) {
    let {
        __scopeTabs: r,
        loop: n = !0,
        ...a
      } = e,
      s = R("TabsList", r),
      l = A(r);
    return (0, t.jsx)(o.F, {
      asChild: !0,
      ...l,
      orientation: s.orientation,
      dir: s.dir,
      loop: n,
      children: (0, t.jsx)(x.f.div, {
        role: "tablist",
        "aria-orientation": s.orientation,
        ...a,
        ref: i
      })
    });
  }, "TabsList")),
  L = i.forwardRef(w(function (e, i) {
    let {
        __scopeTabs: r,
        value: n,
        disabled: s = !1,
        ...l
      } = e,
      u = R("TabsTrigger", r),
      h = A(r),
      c = I(u.baseId, n),
      d = U(u.baseId, n),
      p = n === u.value;
    return (0, t.jsx)(o.M, {
      asChild: !0,
      ...h,
      focusable: !s,
      active: p,
      children: (0, t.jsx)(x.f.button, {
        type: "button",
        role: "tab",
        "aria-selected": p,
        "aria-controls": d,
        "data-state": p ? "active" : "inactive",
        "data-disabled": s ? "" : void 0,
        disabled: s,
        id: c,
        ...l,
        ref: i,
        onMouseDown: (0, a.f)(e.onMouseDown, e => {
          s || 0 !== e.button || !1 !== e.ctrlKey ? e.preventDefault() : (e.currentTarget.focus(), u.onValueChange(n));
        }),
        onKeyDown: (0, a.f)(e.onKeyDown, e => {
          !s && e.target === e.currentTarget && [" ", "Enter"].includes(e.key) && u.onValueChange(n);
        }),
        onFocus: (0, a.f)(e.onFocus, () => {
          let e = "manual" !== u.activationMode;
          p || s || !e || u.onValueChange(n);
        })
      })
    });
  }, "TabsTrigger")),
  D = i.forwardRef(w(function (e, r) {
    let {
        __scopeTabs: n,
        value: a,
        forceMount: s,
        children: o,
        ...l
      } = e,
      u = R("TabsContent", n),
      h = I(u.baseId, a),
      c = U(u.baseId, a),
      p = a === u.value,
      f = i.useRef(p);
    return i.useEffect(() => {
      let e = requestAnimationFrame(() => f.current = !1);
      return () => cancelAnimationFrame(e);
    }, []), (0, t.jsx)(d, {
      present: s || p,
      children: ({
        present: i
      }) => (0, t.jsx)(x.f.div, {
        "data-state": p ? "active" : "inactive",
        "data-orientation": u.orientation,
        role: "tabpanel",
        "aria-labelledby": h,
        hidden: !i,
        id: c,
        tabIndex: 0,
        ...l,
        ref: r,
        style: {
          ...e.style,
          animationDuration: f.current ? "0s" : void 0
        },
        children: i && o
      })
    });
  }, "TabsContent"));
function I(e, t) {
  return `${e}-trigger-${t}`;
}
function U(e, t) {
  return `${e}-content-${t}`;
}
w(I, "makeTriggerId"), w(U, "makeContentId");
var k = ClassesUI;
let F = "font-['Geist_Mono',monospace]",
  O = "font-['Inter_Tight',sans-serif]",
  B = (e, t = 60, i = 0) => ({
    animationDelay: `${i + e * t}ms`
  }),
  z = [{
    value: "tracecloud",
    name: "TraceCloud",
    mark: {
      src: "tracecloud.svg",
      ratio: 2.2
    },
    wordmark: `${O} text-lg font-semibold tracking-tight`,
    metric: "41s",
    metricLabel: "median time to contain",
    period: "Down from three hours",
    quote: "A stolen session used to be a long night. Now Swarm has it suspended before the on-call phone has finished ringing.",
    person: "Nadia Rahman",
    role: "Head of Security Operations, TraceCloud",
    href: "#"
  }, {
    value: "bocero",
    name: "Bocero",
    mark: {
      src: "bocero.svg",
      ratio: 1.225
    },
    wordmark: `${F} text-xs font-medium uppercase tracking-[0.3em]`,
    metric: "68%",
    metricLabel: "fewer alerts to triage",
    period: "First quarter after rollout",
    quote: "The queue is finally the size of the team. What reaches a person is ranked, explained and already half done.",
    person: "Tomas Lang",
    role: "SOC Lead, Bocero",
    href: "#"
  }, {
    value: "parlo",
    name: "parlo",
    mark: {
      src: "parlo.svg",
      ratio: 1
    },
    wordmark: "font-['Outfit',sans-serif] text-xl font-semibold lowercase tracking-tighter",
    metric: "€310k",
    metricLabel: "saved on tooling a year",
    period: "Across three data centres",
    quote: "We switched off four point tools in the first month. Finance asked what else we had been paying for twice.",
    person: "Grace Okafor",
    role: "Platform Director, Parlo",
    href: "#"
  }, {
    value: "meridian",
    name: "Meridian",
    mark: {
      src: "meridian.svg",
      ratio: 43 / 41
    },
    wordmark: "font-['Instrument_Serif',serif] text-2xl italic",
    metric: "100%",
    metricLabel: "of admins on MFA",
    period: "Within 30 days of connecting Okta",
    quote: "Swarm listed the 29 admins we had missed on day one. The last one enrolled before the month was out.",
    person: "Leo Marchetti",
    role: "CISO, Meridian Holdings",
    href: "#"
  }, {
    value: "synnax",
    name: "Synnax",
    mark: {
      src: "synnax.svg",
      ratio: 1.275
    },
    wordmark: `${O} text-lg font-light tracking-wide`,
    metric: "18 min",
    metricLabel: "from leaked key to rotated",
    period: "Was two days in 2025",
    quote: "A key landed in a public repo on a Saturday. By the time I saw the alert, the fix was a pull request waiting on me.",
    person: "Amira Haddad",
    role: "Staff Engineer, Synnax",
    href: "#"
  }, {
    value: "qronos",
    name: "Qronos",
    mark: {
      src: "qronos.svg",
      ratio: 1
    },
    wordmark: "font-['Urbanist',sans-serif] text-base font-bold uppercase tracking-tight",
    metric: "6 weeks",
    metricLabel: "from kickoff to full coverage",
    period: "Planned for five months",
    quote: "Every cloud account and endpoint was covered before the review we had booked to plan the rollout.",
    person: "Jonas Pereira",
    role: "VP Infrastructure, Qronos",
    href: "#"
  }];
CustomersUI = {
  "default": () => {
    let e = i.useRef(null),
      a = (0, n.f)(e, {
        once: !0,
        amount: .25
      }),
      [s, o] = i.useState(z[0].value),
      l = z.some(e => e.value === s) ? s : z[0].value,
      [u, h] = i.useState(!1),
      [c, d] = i.useState(!1),
      [p, f] = i.useState(!1),
      m = c || p || !a,
      g = !u,
      v = a ? "lc-enter" : "opacity-0",
      x = e => {
        if (e.target !== e.currentTarget || !g) return;
        let t = z.findIndex(e => e.value === l);
        o(z[(t + 1) % z.length].value);
      };
    return (0, t.jsxs)("section", {
      ref: e,
      id: "customers",
      "data-slot": "logo-cloud",
      className: "border-t border-white/10 bg-[#010101] text-white antialiased",
      children: [(0, t.jsx)("div", {
        className: "border-b border-white/10",
        children: (0, t.jsx)("div", {
          className: "mx-auto max-w-[1710px] px-[var(--rail)]",
          children: (0, t.jsxs)("div", {
            "data-slot": "logo-cloud-header",
            className: "flex flex-col items-center gap-6 px-[var(--pad)] pt-12 pb-12 text-center lg:pt-16 lg:pb-16",
            children: [(0, t.jsx)("span", {
              className: (0, k.f)(v, `rounded-[4px] bg-[#0b43a2] px-2 py-1 ${F} text-sm uppercase leading-none`),
              children: "Customer results"
            }), (0, t.jsx)("h2", {
              style: B(1, 80),
              className: (0, k.f)(v, `${O} max-w-[820px] text-4xl leading-[1.08] tracking-[-0.02em] text-balance sm:text-5xl`),
              children: "Six security teams and the number they moved"
            }), (0, t.jsx)("p", {
              style: B(2, 80),
              className: (0, k.f)(v, `${O} max-w-[560px] text-base leading-relaxed text-[#9fc7ff] sm:text-lg`),
              children: "Pick a company to see what changed, measured by them, in their words."
            })]
          })
        })
      }), (0, t.jsx)("div", {
        className: "mx-auto max-w-[1710px] px-[var(--rail)]",
        children: (0, t.jsxs)(N, {
          value: l,
          onValueChange: e => {
            e && (o(e), h(!0));
          },
          "data-slot": "logo-cloud-stories",
          onPointerEnter: () => d(!0),
          onPointerLeave: () => d(!1),
          onFocus: () => f(!0),
          onBlur: e => {
            e.currentTarget.contains(e.relatedTarget) || f(!1);
          },
          children: [(0, t.jsx)(P, {
            "aria-label": "Customers",
            style: B(3, 80),
            className: (0, k.f)(v, "grid w-full grid-cols-2 gap-px border-b border-white/10 bg-white/10 sm:grid-cols-3 lg:grid-cols-6"),
            children: z.map(e => {
              let i = e.value === l;
              return (0, t.jsxs)(L, {
                value: e.value,
                "data-slot": "logo-cloud-logo",
                className: "group relative flex h-20 items-center justify-center bg-[#010101] px-4 text-white/45 outline-none transition-colors duration-150 hover:bg-white/[0.03] hover:text-white/75 focus-visible:bg-white/[0.04] data-[state=active]:text-white lg:h-24",
                children: [(0, t.jsxs)("span", {
                  className: "flex items-center gap-2.5",
                  children: [(0, t.jsxs)("span", {
                    "aria-hidden": !0,
                    className: "relative h-6 shrink-0",
                    style: {
                      aspectRatio: e.mark.ratio
                    },
                    children: [(0, t.jsx)("span", {
                      className: "absolute inset-0 bg-current transition-opacity duration-200 group-data-[state=active]:opacity-0",
                      style: {
                        mask: `url(${masks[e.mark.src]}) center / contain no-repeat`,
                        WebkitMask: `url(${masks[e.mark.src]}) center / contain no-repeat`
                      }
                    }), (0, t.jsx)("img", {
                      src: `assets/brand/customers/${e.mark.src.replace(".svg", "-color.svg")}`,
                      alt: "",
                      className: "absolute inset-0 size-full object-contain opacity-0 transition-opacity duration-200 group-data-[state=active]:opacity-100"
                    })]
                  }), (0, t.jsx)("span", {
                    className: (0, k.f)("whitespace-nowrap", e.wordmark),
                    children: e.name
                  })]
                }), (0, t.jsx)("span", {
                  "aria-hidden": !0,
                  className: "absolute inset-x-0 bottom-0 h-0.5 overflow-hidden",
                  children: i && (0, t.jsx)("span", {
                    "data-slot": "logo-cloud-progress",
                    onAnimationEnd: x,
                    style: g ? {
                      animationDuration: "6000ms",
                      animationPlayState: m ? "paused" : "running"
                    } : void 0,
                    className: (0, k.f)("block size-full bg-[#2C4CFD]", g && "lc-progress")
                  })
                })]
              }, e.value);
            })
          }), z.map((e, i) => (0, t.jsxs)(D, {
            value: e.value,
            "data-slot": "logo-cloud-proof",
            className: "grid grid-cols-[minmax(0,1fr)] gap-px bg-white/10 outline-none md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]",
            children: [(0, t.jsxs)("div", {
              className: "flex flex-col gap-3 bg-[#010101] px-[var(--pad)] py-10 lg:py-14",
              children: [(0, t.jsxs)("span", {
                dir: "ltr",
                className: (0, k.f)("lc-swap", `${F} text-xs tabular-nums text-white/40 rtl:text-end`),
                children: [String(i + 1).padStart(2, "0"), (0, t.jsx)("span", {
                  className: "mx-1.5 text-white/20",
                  children: "|"
                }), String(z.length).padStart(2, "0")]
              }), (0, t.jsxs)("p", {
                style: B(1),
                className: (0, k.f)("lc-swap", `${O} mt-3 flex flex-col gap-1`),
                children: [(0, t.jsx)("span", {
                  dir: "ltr",
                  className: "text-6xl tracking-[-0.03em] tabular-nums rtl:text-end sm:text-7xl",
                  children: e.metric
                }), (0, t.jsx)("span", {
                  className: "text-lg text-white/85",
                  children: e.metricLabel
                })]
              }), (0, t.jsx)("span", {
                style: B(2),
                className: (0, k.f)("lc-swap", `${O} text-sm text-white/45`),
                children: e.period
              })]
            }), (0, t.jsxs)("figure", {
              className: "flex flex-col justify-center gap-6 bg-[#010101] px-[var(--pad)] py-10 lg:py-14",
              children: [(0, t.jsxs)("blockquote", {
                style: B(2),
                className: (0, k.f)("lc-swap", `${O} text-xl leading-relaxed tracking-[-0.01em] text-pretty sm:text-2xl`),
                children: ["“", e.quote, "”"]
              }), (0, t.jsxs)("figcaption", {
                style: B(3),
                className: (0, k.f)("lc-swap", `${O} flex flex-wrap items-end justify-between gap-x-6 gap-y-4`),
                children: [(0, t.jsxs)("span", {
                  className: "flex flex-col gap-0.5",
                  children: [(0, t.jsx)("span", {
                    className: "text-sm text-white",
                    children: e.person
                  }), (0, t.jsx)("span", {
                    className: "text-sm text-white/45",
                    children: e.role
                  })]
                }), (0, t.jsxs)("a", {
                  href: e.href,
                  className: "group inline-flex items-center gap-1.5 text-sm text-[#9fc7ff] underline-offset-4 outline-none hover:underline focus-visible:underline",
                  children: ["Read the story", (0, t.jsxs)("span", {
                    className: "sr-only",
                    children: [" from ", e.name]
                  }), (0, t.jsx)(r.G, {
                    "aria-hidden": !0,
                    className: "size-3.5 transition-transform duration-150 ease-out group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                  })]
                })]
              })]
            })]
          }, e.value))]
        })
      })]
    });
  }
};
