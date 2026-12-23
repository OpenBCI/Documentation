---
id: BrainBay
title: BrainBay
---

[BrainBay](https://github.com/ChrisVeigl/BrainBay) is a free, open-source biofeedback and neurofeedback program for Windows. You build your signal processing steps visually, by connecting blocks (a "visual programming language"). It includes drivers for OpenBCI boards.

:::note
This guide was written for an older version of BrainBay (2.1). Menu names may be different.
:::

## Installation

Download the installer (`Setup_BrainBay.exe`) from the [BrainBay releases page](https://github.com/ChrisVeigl/BrainBay/releases).

Run the installer and follow the prompts. When you're finished, a BrainBay icon should appear on your desktop.

## Which OpenBCI Element Should I Use?

In BrainBay, each block is called an "element". There are two elements you can use to connect an OpenBCI board:

| Element | Boards | Notes |
| --- | --- | --- |
| **BrainFlow** element | Cyton, Cyton + Daisy, Ganglion | Uses [BrainFlow](ForDevelopers/01-SoftwareDevelopment.md). For the Ganglion, it supports both the BLED112 dongle and the computer's built-in Bluetooth ("Ganglion Native"). |
| **EEG Amplifier** element ("OpenBCI 8 Channels" / "OpenBCI 16 Channels") | Cyton, Cyton + Daisy | Older driver that reads the Cyton's serial data directly. This is the method shown below. |

## Getting Started

Double-clicking the BrainBay icon will open a demo screen. To learn more about BrainBay's capabilities, click one of the demo options.

To begin using BrainBay yourself, click Design -> New from the toolbar at the top of the screen.

## Importing data from OpenBCI to BrainBay

BrainBay's "import data from file" option only works with archive (.arc) files. The OpenBCI GUI saves data as comma-separated values (CSV) in .txt files, so you can't import those recordings directly. Instead, stream your data live, as shown below.

## Live Stream from OpenBCI to BrainBay

To stream data live from your OpenBCI board within a BrainBay design, select Insert Element -> Source -> Biosignal/EEG Amplifier and one of the OpenBCI devices. For example, if you are using a Cyton board (without the Daisy extension), select "OpenBCI 8 Channels".

After selecting your device, an EEG window will appear. Select your device's COM port. To find it, see the [FTDI Buffer Fix on Windows](Troubleshooting/04-FTDI_Fix_Windows.md) guide.

Click "Connect/Disconnect." A checkmark should appear in the "connected:" box.

Exit out of the device configuration window. An icon corresponding to your OpenBCI board should have appeared in your design window. Re-open the configuration window at any time by right-clicking on the icon.

Your board is now connected to BrainBay. In the next section, we'll show a simple example of how to display your OpenBCI data.

## Quick Project: Using the Oscilloscope Tool

BrainBay has a wide variety of useful tools for streaming EEG data. To get familiar with BrainBay's interface, and to double-check your board is streaming data, we'll show how to use the oscilloscope tool. An oscilloscope is a tool that displays changes in signal voltage vs. time (just like the main display of the OpenBCI GUI).

Select Insert Element -> Target -> Oscilloscope from the toolbar.

An icon representing the oscilloscope will appear in the "Design" window. Drag it off the icon representing your OpenBCI board if necessary.

A second window will pop up behind your design window. This window will display the oscilloscope output. Reposition the Design and Oscilloscope windows so both are visible.

Click on the "Design" window. Click on the icon for the Cyton board, so that it's outlined in yellow. Decide which input channel (or which Cyton board pin) you want to display on the oscilloscope. Click and hold the orange circle next to that channel. Drag the cursor to the yellow "chan1" circle on the oscilloscope icon. A red line should now connect the two circles.

Press the "Play (F7)" button at the bottom of the BrainBay screen. A red LED on your Dongle should turn on. This means your board is streaming live data to your computer!

Tap on the pins of your OpenBCI Cyton board. You should see a signal response in the oscilloscope window.

You are now using BrainBay to view live data from your OpenBCI board. To see more than one channel at once, connect another OpenBCI channel to "chan2" on the oscilloscope icon.


## Documentation

- [BrainBay on GitHub](https://github.com/ChrisVeigl/BrainBay): source code, README, and releases.
- [BrainBay & OpenBCI tutorials](https://sites.google.com/site/biofeedbackpages/brainbay-openbci): a community tutorial page (written for older versions).

Did you use BrainBay and OpenBCI to build something new? Post about it on our [Community page](https://openbci.com/community/)!
