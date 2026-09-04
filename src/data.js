export const BRAND = {
  // Shown in the gothic wordmark at the top of the Hall of Fame.
  name: 'TalKanddo merch hall of fame',
  tagline: 'Merch Hall of Fame.',
  slots: 50,
}
export const ADMIN_PASSCODE = 'TalkndDo'

// ------------------------------------------------------------
//  MERCH — add / remove / edit items freely.
//
//  image:    paste any image URL, or './file.png' for a file
//            you put in the /public folder. Leave '' for a
//            placeholder.
//  soldOut:  set to true when an item is finished. It shows a
//            "SOLD OUT" stamp, the Book button switches off, and
//            it drops out of the booking list. Flip back to false
//            when you restock.
// ------------------------------------------------------------
export const MERCH = [
  // {
  //   id: '1st_white-tee',
  //   name: 'TalkandDo merch first drop',
  //   subtitle: 'Limited edition',
  //   price: '₦40,000',
  //   image: './1st_drop_talknddo_white.jpeg',
  //   soldOut: true,
  // },
  {
    id: '1st_black-tee',
    name: 'TalkandDo merch first drop',
    subtitle: 'Limited edition',
    price: '₦40,000',
    image: './1st_drop_talknddo_black.jpeg',
    soldOut: true,
  },
{
    id: '2nd_black-tee',
    name: 'TalkandDo merch second drop',
    subtitle: 'Limited edition',
    price: '₦40,000',
    image: './2nd_drop_talknddo_black.jpeg',
    soldOut: true,
  },

  {
    id: 'hoodie',
    name: 'TalkandDo merch third drop',
    subtitle: 'Limited edition',
    price: '₦45,000',
    image: './second-drop.jpeg',
    soldOut: true,
  },
  {
    id: 'cap',
    name: 'Crest Cap',
    subtitle: 'Everyday',
    price: '₦15,000',
    image: '',
    soldOut: false,
  },
]
