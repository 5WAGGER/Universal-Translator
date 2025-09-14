export default [
  {
    title: "Atbash",

    description: "Monoalphabetic substitution cipher originally used to encrypt the Hebrew alphabet",

    exception: "Only letters",

    convertFrom: [
      "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z", " "
    ],

    convertToo: [
      "z", "y", "x", "w", "v", "u", "t", "s", "r", "q", "p", "o", "n", "m", "l", "k", "j", "i", "h", "g", "f", "e", "d", "c", "b", "a", " "
    ],
  },

  {
    title: "Morse Code",

    description: "A method used in telecommunication to encode text characters as standardized sequences of two different signal durations, called dots and dashes",

    exception: "Only letters and numbers",

    convertFrom: [
        "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", " "

      ],

    convertToo: [
      " ·- ", " -··· ", " -·-· ", " -·· ", " · ", " ··-· ", " --· ", " ···· ", " ·· ", " ·--- ", " -·- ", " ·-·· ", " -- ", " -· ", " --- ", " ·--· ", " --·- ", " ·-· ", " ··· ", " - ", " ··- ", " ···- ", " ·-- ", " -··- ", " -·-- ", " --·· ", " ----- ", " ·---- ", " ··--- ", " ···-- ", " ····- ", " ····· ", " -···· ", " --··· ", " ---·· ", " ----· ", "      "
    ]
  },

   {
    title: "Binary",

    description: "A coding system using the binary digits 0 and 1 to represent a letter, digit, or other character in a computer or other electronic device.",

    exception: "Only letters and numbers",

    convertFrom: [
        "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", " "

      ],

    convertToo: [
     " 01100001", " 01100010", " 01100011", " 01100100", " 01100101", " 01100110", " 01100111", " 01101000", " 01101001", " 01101010", " 01101011", " 01101100", " 01101101", " 01101110", " 01101111", " 01110000", " 01110001", " 01110010", " 01110011", " 01110100", " 01110101", " 01110110", " 01110111", " 01111000", " 01111001", " 01111010", " 00110000", " 00110001", " 00110010", " 00110011", " 00110100", " 00110101", " 00110110", " 00110111", " 00111000", " 00111001", " 00100000"
        
    ]
  },
  

]