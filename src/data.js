export const BRAND = {
  // Shown in the gothic wordmark at the top of the Hall of Fame.
  name: 'Hall of Fame',
  tagline: 'List of those who copped the merch',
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
  {
    id: 'white-tee',
    name: 'Talking Doing White',
    subtitle: 'Limited edition',
    price: '₦25,000',
    image: '',
    soldOut: false,
  },
  {
    id: 'black-tee',
    name: 'Talking Doing Black',
    subtitle: 'Limited edition',
    price: '₦25,000',
    image: '',
    soldOut: false,
  },
  {
    id: 'hoodie',
    name: 'Signature Hoodie',
    subtitle: 'Winter drop',
    price: '₦45,000',
    image: '',
    soldOut: false,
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
