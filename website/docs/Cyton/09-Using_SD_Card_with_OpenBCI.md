---
id: CytonSDCard
title: Using SD Card with Cyton and CytonDaisy Board
---
import Admonition from '@theme/Admonition';

## Overview

There are many situations where logging biometric data to local storage may be desirable. You may be doing a sleep study, or out on the road with your OpenBCI, and the wireless connection to a PC may be tenuous. The amount of data you are producing may require more bandwidth than the BLE connection can handle. This tutorial will cover the basics of adding an SD card for local storage to OpenBCI, how the data is formatted on the card, and how to retrieve the data after you've logged it. 

The data saved to SD card is sampled at 250 Hz, even if you use a CytonDaisy 16-channel board! Therefore you are not limited to the 125 Hz sampling rate when streaming data from CytonDaisy. Note, the data still streams from CytonDaisy to computer at 125 Hz, but the sampling rate is 250Hz if you select the 'save to SD card' option in the GUI start screen.


## SD Card Basics

![SD_Class](../assets/CytonImages/SDclass.jpg)
![SD_Cards](../assets/CytonImages/MicroSDcards.jpg)

Low-cost and slow cards are **not** recommended. OpenBCI generates about 1 megabyte of data per minute when recording 8 channels at the default rate of 250 Hz, so the card needs to keep up.

When shopping for a card, look for:

| Feature | What to look for |
|---|---|
| Type | **microSDHC** (the "HC" logo). Most microSD cards come with an adapter to full-size SD. |
| Capacity | **32 GB or smaller**. Larger cards (64 GB and up) are microSDXC: they usually come formatted as exFAT, and Windows can't format them as FAT32 with its built-in tools. |
| Speed | **Class 10** (a "C" with a 10 inside) or **U1/U3** |
| Brand | A well-known brand such as **SanDisk**. People have reported issues with _Transcend_ and _Samsung_ Class 10 cards. |

Cards that the OpenBCI team has recorded to successfully, once formatted as described below:

- SanDisk Ultra 32 GB microSDHC
- SanDisk Edge 16 GB microSDHC

### Formatting

<Admonition type="info" title="The partition scheme matters, not only the format" className="sd-card-rule">

The Cyton can only write to a card that is **FAT32** **and** uses the **MBR** partition scheme.

If the card is FAT32 but uses **GPT**, the Cyton does not create any file, and you lose the data from that session.

The Windows **Format** option and the **SD Card Formatter** from the SD Association can format a card as FAT32, but they **do not change the partition scheme**. A GPT card stays GPT. Use the steps below instead.

<details>
<summary>What do FAT32, MBR and GPT mean?</summary>

- **FAT32** is the *file system*: how files are stored on the card.
- **MBR** (Master Boot Record) is the *partition scheme*: how the card is divided into sections. The other common scheme is **GPT** (GUID Partition Table), sometimes shown as "GUID Partition Map".

New cards usually come from the factory as MBR + FAT32. A card can end up as GPT after it has been formatted on a computer.

</details>

</Admonition>

All files that OpenBCI boards create are saved in the root of the card. You don't need to create any folders.

#### Formatting SD Card on Windows 11

These steps use **DiskPart**, a disk tool that comes with Windows. They set the card to MBR and format it as FAT32. They were tested on Windows 11.

:::caution
The `clean` command erases **everything** on the selected disk, without asking for confirmation. Back up anything you need from the card first. Disconnect other external drives so you don't select the wrong one by mistake.
:::

**1. Find the card's disk number**

Insert the card. Right-click the Start button and open **Terminal (Admin)**. Then run:

```
diskpart
```

Inside DiskPart, run one command at a time:

```
list disk
```

A 32 GB card usually shows up as about 29 GB. An asterisk (`*`) in the **Gpt** column means the card uses GPT.

Replace `N` below with the card's disk number:

```
select disk N
detail disk
```

Check that the name, type (USB) and size match your card. **Stop if you can't confirm it's the card, or if the disk shows a Windows or system volume.**

**2. Set the partition scheme and format the card**

Run one line at a time. If a command fails, stop and check the error before you continue.

```
clean
convert mbr
create partition primary
format fs=fat32 label=SDCARD quick
assign
exit
```

:::note
After `create partition primary`, Windows may open a window asking you to format the disk. Click **Cancel** and continue in DiskPart.
:::

`SDCARD` is the name the card shows in File Explorer. If your Windows is in another language, DiskPart shows its messages in that language, but the commands are the same.

**3. Check the result**

Back in the terminal (these commands only work in PowerShell), replace `N` with the same disk number and run:

```
Get-Disk -Number N | Format-List PartitionStyle
Get-Partition -DiskNumber N | Get-Volume | Format-List FileSystemLabel,FileSystem
```

`PartitionStyle` should show **MBR**, `FileSystemLabel` should show **SDCARD** and `FileSystem` should show **FAT32**.

In File Explorer, right-click **SDCARD** and select **Eject** before you remove the card.

#### Formatting SD Card on Mac

This command sets the card to MBR and formats it as FAT32 in one step. The OpenBCI team tested it on macOS.

:::caution
`eraseDisk` erases **everything** on the selected disk. Make sure you pick the card and not your Mac's internal drive.
:::

**1. Find the card's disk identifier**

Insert the card, open **Terminal** and run:

```
diskutil list
```

Find the card by its size. Its identifier looks like `/dev/disk4`. The number changes from computer to computer.

**2. Format the card**

Replace `/dev/diskN` with the card's identifier:

```
diskutil eraseDisk FAT32 CYTON32 MBRFormat /dev/diskN
```

`CYTON32` is the name the card will show in Finder.

**3. Check the result**

Run `diskutil list` again. The card should show `FDisk_partition_scheme` (this means MBR) and a `DOS_FAT_32` partition.

Eject the card in Finder before you remove it.

#### Formatting SD Card on Linux

We haven't tested a specific method on Linux. Whatever tool you use, make sure the card ends up with an **MBR** partition table (some tools call it "msdos" or "DOS") and a single **FAT32** partition.

### Writing to SD Card using the OpenBCI GUI

Before starting the session, expand the dropdown in the "Write to SD Card?" section of the Control Panel with Cyton as the Data Source. Select the maximum file size in minutes. Note that the dropdown can scroll to show more options.

![WriteToSDGUIScreenshot](../assets/CytonImages/GUI_V5-Cyton_WriteToSDCard_Screenshot.png)

:::caution Don't cut power while recording
If the Cyton loses power, is reset, or the card is pulled out while it is recording, the card can get corrupted and you can lose the data from that session.

- Start with fully charged or new batteries, especially for long recordings.
- Always click **Stop Data Stream** before you turn off the board or remove the card.
:::

#### Check that the Cyton is recording

With **Write to SD Card** enabled, the **blue LED** on the Cyton should blink 3 times when you click **Start Data Stream**. If it doesn't blink, the board is not recording to the card: stop and check how the card is formatted before you continue with your session.

### Loading SD Card files for Playback using OpenBCI GUI

**SD file conversion is no longer necessary in GUI v5. Simply select an SD card file from the Cyton or Cyton+Daisy and it will load for playback!**

![LoadSDCardPlaybackScreenshot](../assets/CytonImages/GUI_V5-Cyton_LoadSDCardPlayback_Screenshot.png)

### Block Writing

In order to write OpenBCI data to the SD card in a timely fashion, we are using a block writing technique in Arduino and chipKIT. Blocks are 512 bytes. That means that OpenBCI will collect bytes as they come in from the sensors, and when a block is complete (512 bytes) it is written to the file on SD card. First, of course, the file needs to be created, and memory on the card allocated. OpenBCI uses ASCII commands to control the creation of a file. The following key commands allocate different amounts of SD card memory

```

'A': BLOCK_COUNT = BLOCK_5MIN	= 5.6Mb
'S': BLOCK_COUNT = BLOCK_15MIN	= 17Mb
'F': BLOCK_COUNT = BLOCK_30MIN	= 34Mb
'G': BLOCK_COUNT = BLOCK_1HR	= 67Mb
'H': BLOCK_COUNT = BLOCK_2HR	= 133.5Mb
'J': BLOCK_COUNT = BLOCK_4HR	= 266.8Mb
'K': BLOCK_COUNT = BLOCK_12HR	= 800Mb
'L': BLOCK_COUNT = BLOCK_24HR	= 1.6Gb
'a': BLOCK_COUNT = ~14 seconds	= 262Kb

```

In the OpenBCI GUI, the "Write to SD Card?" dropdown selects the maximum file length (blocks 'A' to 'L'). The small 'a' block allocation is for testing. You can use it if you like. Make sure the card is installed correctly on the OpenBCI board before you send the command to create the file. If you don't have the card installed, all is not lost! The program will hang until a valid card is installed and the file created. One of the nice things about writing the data in blocks is that once the block is written, it is on the card. In other words, if you create a file that allocates 30 minutes of record time and then stop your recording after only 15 minutes (by clicking **Stop Data Stream** in the GUI), all of the data that was written will still be on the card!

### OpenBCI Formatting

#### File Naming

We are using the SDFat library, which limits our file name to the old 8.3 format (8 character file name, three character file type extension). OpenBCI automatically creates SD files with an incrementing counter as part of the file name. For example, the first file that you ever make with your OpenBCI board will be called OBCI_01.TXT and the next one will be called OBCI_02.TXT. The numbering counts up in Hexadecimal until you get to file OBCI_FF.TXT, the next file will be OBCI_00.TXT. So, you have up to 256 discreet files that you can make on the SD card before you overwrite anything. The file name counter values are saved in the Arduino and chipKIT EEPROM, and incremented every time you create a file.

### Data Logging Format

We tried to make it as easy as possible to log the data, given the 512 block limitation. (A sample of a saved file is to the right) Because it's difficult to manage signed decimal values in a timely fashion, we are writing all of the data in hexadecimal. That also makes it easier to anticipate file size and record time. In the example you can see that each ADS channel value is a 24bit number separated by a comma. The Accelerometer/Aux values are 16bit, and only written when they get updated or are used (activated). In this example, the Accelerometer is sampling at 50Hz, while the ADS1299 is sampling at 250Hz.

```

Sample#, 8 ADS Channel Values, 3 Accelerometer/Aux Values

8B,028A3C,028A0E,028A86,028A04,0288FB,028AB7,028962,028A42
8C,028A3D,028A09,028A89,028A08,0288FE,028AC5,028960,028A3C
8D,028A3A,028A0B,028A85,028A01,0288ED,028AB1,02895A,028A3D
8E,028A41,028A06,028A83,0289FE,0288F2,028AAD,028953,028A3A,02A0,FF80,21A0
8F,028A42,028A02,028A79,0289FC,0288E8,028AAF,02894D,028A3F
90,028A32,028A0C,028A7C,0289FF,0288EE,028AB4,028959,028A3A
91,028A39,028A03,028A80,028A04,0288F6,028AB6,02894D,028A29
92,028A3B,028A0C,028A84,028A04,0288F1,028ABE,028952,028A37
93,028A3D,028A0F,028A7E,0289F6,0288EA,028AC2,02895A,028A35,02A0,FF80,2190
94,028A40,028A11,028A76,028A03,0288E4,028ABD,028953,028A38

```

The saved file also contains meta-data at the beginning and end. Lines of text start with a **%** symbol, so that conversion software will know they are just text. The first line time-stamps with the time in milliseconds **_since the board was turned on_**. If for any reason the streaming data is stopped during a recording session, The stop time will be inserted, and if re-started, there will be another start time stamp. At the end of the file there is a record of the total write time in milliseconds, and information about the block write performance: min block write and max block write in microseconds, as well as record of any blocks that took more than two milliseconds to write. Examples of the meta-data at right.

```

%START AT
00001C70
00,8822D0,882E56,8CB903,8AA6B0,88101E,881459,8C9E38,8CC28A
01,882194,882D1F,8CB47F,8AA0B5,880EE8,881321,8C9B2D,8CC403
....
50,876554,8770E3,8BFE9F,891AE4,875316,875739,8BE3A1,8C0FE0
%STOP AT
000025BD
%START AT
0000315A
00,866B60,8676F6,8B099A,86F099,8659F9,865DAA,8AE564
01,866A24,8675B7,8B05B9,86E9D6,8658B7,865C68,8AE291
....
%Total time mS:
00005F53
%min Write time uS:
0000012B
%max Write time uS:
00000131
%Over:
00000000
%block, uS

```

The OpenBCI GUI reads these hexadecimal files directly. See [Loading SD Card files for Playback using OpenBCI GUI](#loading-sd-card-files-for-playback-using-openbci-gui).

### Converting Hex files in OpenBCI GUI (Deprecated)

:::caution Deprecated
This section only applies to OpenBCI GUI v4.2.0 and earlier. GUI v5 loads SD card files directly, so no conversion is needed. See [Loading SD Card files for Playback using OpenBCI GUI](#loading-sd-card-files-for-playback-using-openbci-gui).
:::

<details>

<summary><b>DEPRECATED -- Expand this dropdown for instructions to convert SD files using GUI v4.2.0</b></summary>

<br />Note: To convert very large recordings, you must run the OpenBCI_GUI Sketch in Processing after changing "Increase Maximum Available Memory to: " at least 9000 MB aka 9GB.<br />

We don't currently have a way to recall the file contents from the OpenBCI board over the Radio link to the Dongle. You must remove the SD card from the OpenBCI board and access the files via your computer.<br />

![SelectFilePrompt](../assets/CytonImages/GUI_selectSDfile.jpg)<br />

On startup, the OpenBCI GUI will ask you for the data source you want to work with. Select **PLAYBACK(from file)** and click the **SELECT SD FILE** button.<br />

![SelectSDfile](../assets/CytonImages/GUI_selectSDfileWindow.jpg)<br />

Navigate to the OpenBCI generated file, and click **OPEN**. The GUI will convert the file you selected. The resulting file will be placed inside a file called EEG_Data in the Processing OpenBCI GUI Sketch Folder. The file naming convention is **SDconverted-Year-Month-Day-Time.txt**. Example:<br />

_/Documents/OpenBCI_GUI/SDconverted-2015-01-14_13-35-54.txt_<br />

</details>
