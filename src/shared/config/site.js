// TODO(client): the live site shows two addresses (here and on the Contact page). Please confirm.
export const SITE = {
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://gastroworldclinic.com',
  social: [
    { label: 'Facebook', icon: 'fab fa-facebook-f', href: 'https://www.facebook.com/gastroworldpune/' },
    { label: 'Instagram', icon: 'fab fa-instagram', href: 'https://www.instagram.com/gastro_world_pune/' },
    // The YouTube link is empty on the live site. Add it here when available.
    { label: 'YouTube', icon: 'fab fa-youtube', href: '' },
  ],
};
