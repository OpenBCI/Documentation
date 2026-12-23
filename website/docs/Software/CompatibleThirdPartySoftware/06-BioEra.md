---
id: BioEra
title: BioEra
---

[BioEra](https://www.bioera.net/) is a visual designer for analyzing signals in real time on Windows. It is commercial software made by Proatech, with a free trial version for non-commercial use.

You build a "design" visually. A design represents the flow of data from an input (for example, a biofeedback device) to an output (for example, visual or sound feedback). The flow can be customized with hundreds of built-in objects (elements). For example, you can filter the amplitude of alpha brainwaves from an EEG signal and use it to trigger a MIDI sound, a video, or another action when it passes a threshold.

:::note
This guide was written for an older version of BioEra (trial 4.027). Menu names may be different.
:::

## Which OpenBCI Boards Are Supported?

According to the [BioEra manual](https://www.proatech.com/be/manual.html):

| Board | BioEra element | Connection |
| --- | --- | --- |
| Cyton, Cyton + Daisy | **OpenBCI** element, connected to a serial port element | USB Dongle |
| Ganglion | **Ganglion** element | Bluetooth Low Energy: Windows' built-in Bluetooth (Windows 10 or later) or a BLED112 dongle |

This guide shows the Cyton. For the Ganglion, see the BioEra manual.

## Installation

Download BioEra from [Proatech's download page](https://www.proatech.com/download.php). The free trial is described on the [BioEra Trial page](https://www.proatech.com/products/bioeratrial/).

Run the installer and follow the prompts.

During installation, you may get an error that your computer has the incorrect processor for the program; just disregard the warning and continue with the installation.

## Getting Started

Once installation is complete, navigate to the new "BioEraTrial" folder and double-click the "bioera" executable file. This will run BioEra.

A PacMan demo will pop up automatically. Play around with the demo, or take a look at the [BioEra website](https://www.bioera.net/) to learn more about the software's capabilities.

## Streaming from OpenBCI within BioEra

This section will show how to stream data live from your OpenBCI board within BioEra. We'll also show how to use the oscilloscope tool, as an introduction to BioEra's interface and as a way to verify your board is streaming data to BioEra.

Start BioEra. To start a new project, select System -> New Design from the toolbar of one of the windows.

Two new windows will appear - one with a light gray background (the "design" window) and one with a dark gray background (the "output" window). In the design window, select Element -&gt; New.

In the New Element window, find the serial port object (called "FTDI Serial Port" in the version this guide was written for; the current manual calls it "SerialPort"). Select it and click "OK".

A serial port icon should now be visible in the design window.

Navigate to Element -> New again from the toolbar. Find the "OpenBCI" object. Select it and click "OK". An OpenBCI icon should now be visible in the design window.

Connect the output of the serial port object with the input of the OpenBCI object. To connect the two objects, click on the output of the serial port object, then click on the input of the OpenBCI object.

You're ready to stream live data from your OpenBCI board! In the next section, we'll give an example of how to use and display your OpenBCI data using BioEra tools.

## Quick Project: Using the Oscilloscope Tool

BioEra has a wide variety of useful tools for streaming EEG data. To get familiar with BioEra’s interface, and to double-check your board is streaming data, we’ll show how to use the oscilloscope tool. An oscilloscope is a tool that displays changes in signal voltage vs. time (just like the main display of the OpenBCI GUI).

Select an oscilloscope object the same way you selected the serial port and OpenBCI objects. In addition to the oscilloscope icon in the design window, an oscilloscope display will appear in the dark gray window. Connect one of the OpenBCI channels to the oscilloscope icon input.

Select the "View" button at the top of the design window.

Press the "play" button at the top of the design window. Data will start streaming from your board into BioEra (BioEra should automatically identify your board's serial port). A red light should appear on the OpenBCI Dongle; this means data is streaming from your OpenBCI board to your computer.

Tap on the pins of your OpenBCI board. You should see the oscilloscope signal react accordingly.

You are now streaming live data from your OpenBCI board into BioEra! Check out the rest of BioEra's tools for EEG streaming and processing.

## Documentation

To learn more about BioEra, look through their [manual](https://www.proatech.com/be/manual.html) or [forum](http://www.bioera.net/support/forum.jsp).

Build something new using BioEra and OpenBCI hardware? Post about it on our [Community page](https://openbci.com/community/)!
