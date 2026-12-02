/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Content Dictionary (English)
 * Single source of truth for all wedding copy across all sections.
 */

export const content = {
  // Navigation
  nav: {
    brand: "D&S",
    home: "HOME",
    ourStory: "OUR STORY",
    details: "DETAILS",
    meetUs: "PEOPLE",
    celebrate: "CELEBRATION",
    rsvp: "RSVP",
  },

  // Scene 0: Envelope Opening Invitation Intro
  intro: {
    kicker: "A LITTLE NOTE FOR A BIGGER CHAPTER",
    together: "DHRITI & SOHAM",
    foreverBegins: "Forever begins here",
    openInvitation: "Open Invitation",
    subNote: "Tap seal or envelope to open",
    skip: "Skip Intro",
    replay: "Replay Invitation",
  },

  // Section 1: Gateway Hero
  hero: {
    coupleNames: "Dhriti & Soham",
    subtitle: "Hand in hand, into forever",
    tagline: "SAVE THE DATES FOR LOVE, LAUGHTER & PHERAS!",
  },

  // Section 2A: Conversational Chat Reveal
  chat: {
    kicker: "Leaked from the DMs",
    title: "From 'Let's plan an outing' to 'Let's get married'",
    messages: [
      { sender: "bride", text: "I think we should tell this to everyone 💕", time: "02:06" },
      { sender: "groom", text: "What?", time: "02:06" },
      { sender: "bride", text: "That WE ARE GETTING MARRIED! 💍", time: "02:12" },
      { sender: "groom", text: "Finally! It's been a long walk here 🥹", time: "02:12" },
    ],
  },

  // Section 2B: Note From Us
  note: {
    kicker: "Our big day means nothing without you.",
    title: "A Little Note From Us",
    subtitle: "Well this is happening!",
    p1: "Somewhere between a thousand conversations, countless laughs, and a little bit of magic, we found each other. And now we're getting married.",
    p2: "We're so happy to have our favourite people here to celebrate with us. This little corner of the internet has all the details you need. The plans are coming together, the excitement is building, and we can't wait for great company, lots of laughter, and a little wedding-day magic.",
    closing: "With all our love,",
    couple: "Dhriti & Soham",
  },

  // Section 3: Wedding Details & Live Countdown
  scratch: {
    kicker: "SAVE OUR DATE & VENUE",
    title: "Wedding Details",
    subtitle: "a beautiful adventure begins",
    venueLabel: "THE VENUE",
    venueName: "Banquet 9 & 10",
    venueAddress: "Evershine Mall, Chincholi Bunder, New Link Road, Malad West, Mumbai",
    timing: "Celebrations begin at 4:30 PM",
    timingTag: "EVENING",
    directions: "Directions ↗",
    revealedPrefix: "our wedding date is:",
    revealedDate: "12 February 2027",
    revealedLocation: "Friday · Mumbai",
    countdownTitle: "The Countdown has started",
    days: "Days",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds",
    subDays: "DAYS",
    subHours: "HOURS",
    subMins: "MINS",
    subSecs: "SECS",
  },

  // Section 4: Meet the Bride & Groom & Families
  people: {
    sectionTitle: "Meet the Bride & Groom",
    sectionSubtitle: "THE TWO SOULS BEHIND THIS CELEBRATION",
    familiesSubtitle: "With the blessings of our elders and love from our families",
    brideFamily: {
      familySurname: "THE SHAH FAMILY",
      grandparentsLabel: "GRANDPARENTS",
      grandparents: [
        "Late Shri Dashrathlal Khemchandlal Shah",
        "Late Smt Jyotsnaben Dashrathlal Shah",
      ],
      grandparents2: [
        "Shri Harshadbhai Ramanlal Shah",
        "Smt Kundanben Harshad Shah",
      ],
      parentsLabel: "PARENTS",
      parents: [
        "Shri Kalpesh Dashrathlal Shah",
        "Smt Ami Kalpesh Shah",
      ],
      siblingsLabel: "SIBLING",
      siblings: [
        "Vedant Kalpesh Shah",
      ],
    },
    groomFamily: {
      familySurname: "THE MEHTA FAMILY",
      grandparentsLabel: "GRANDPARENTS",
      grandparents: [
        "Late Shri Rameshchandra Shankardas Mehta",
        "Late Smt Ritaben Rameshchandra Mehta",
      ],
      grandparents2: [
        "Late Shri Chhabildas Dhanji Bhuva",
        "Late Smt Elaben Chhabildas Bhuva",
      ],
      parentsLabel: "PARENTS",
      parents: [
        "Shri Manish Rameshchandra Mehta",
        "Smt Jigna Manish Mehta",
      ],
      siblingsLabel: "SIBLING",
      siblings: [
        "Kewal Manish Mehta",
      ],
    },
  },

  // Section 5: Celebration Lounge Hub
  celebrationHub: {
    kicker: "THE CELEBRATION LOUNGE",
    title: "Celebration Lounge",
    subtitle: "Be a part of the celebrations, upload a memory with us, send us your blessings, and loudest cheer",
    tabTugOfWar: "Tug of War",
    tabBlessings: "Blessings",
    tabGallery: "Memory Wall",
  },

  // Section 5A: Tug of War
  tugOfWar: {
    title: "Tug of War",
    brideCountLabel: "Team Bride",
    groomCountLabel: "Team Groom",
  },

  // Section 5B: Shower of Blessings
  blessings: {
    title: "Shower of Blessings",
    quickPrompt: "Tap to shower instant blessings",
    placeholder: "Or write your own heartfelt blessing for Dhriti & Soham...",
  },

  // Section 5C: Memory Wall
  memoryWall: {
    title: "Memory Wall",
    uploadBtn: "UPLOAD A PHOTO →",
    uploadTitle: "Got a memory with us? Upload it here for us to revisit",
    dragPrompt: "Click or tap to choose a photo from camera roll",
    cancel: "Cancel",
    submitting: "Thank you for sharing your memory with us! 🤍",
    submitPhoto: "Save Memory",
    polaroidSticky: "Good Memories 🤍",
  },

  // Section 6: RSVP Form
  rsvp: {
    kicker: "KINDLY FAVOR US WITH YOUR REPLY",
    title: "Will You Join Our Celebration?",
    nameLabel: "Your Full Name",
    namePlaceholder: "Your name is our guestlist...",
    attendingLabel: "Are you attending?",
    yes: "Ofcourse Yes",
    no: "Unfortunately No",
    submit: "CONFIRM RSVP",
    submitting: "Submitting...",
    successTitle: "RSVP Received",
    errorNotice: "Something went wrong. Please try again.",
  },

  // Section 7: Footer
  footer: {
    tagline: "Made with Love, Magic and Drama by #SoDrimatic.",
    rights: "All rights reserved.",
  },
};

// Backwards compatibility alias if accessed via content.en
content.en = content;

export default content;
