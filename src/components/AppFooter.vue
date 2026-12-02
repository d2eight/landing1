<script setup lang="ts">
import AppButton from './AppButton.vue';
import twitterIcon from '../assets/twitter.svg';
import dribbleIcon from '../assets/dribble.svg';
import instIcon from '../assets/inst.svg';
import behanceIcon from '../assets/behance.svg';

interface LinkGroup {
  title: string;
  links: string[];
}
interface Social {
  name: string;
  icon?: string;
}
const props = withDefaults(
  defineProps<{
    linkGroups?: LinkGroup[];
    socials?: Social[];
  }>(),
  {
    linkGroups: () => [
      {
        title: 'Company',
        links: [
          'About Us',
          'Careers',
          'Press & Media',
          'Leadership Team',
          'Sustainability',
        ],
      },
      {
        title: 'Resources',
        links: [
          'Blog',
          'Case Studies',
          'Whitepapers',
          'FAQs',
          'Webinars',
          'Support Center',
        ],
      },
    ],
    socials: () => [
      { name: 'Dribbble', icon: dribbleIcon },
      { name: 'Behance', icon: behanceIcon },
      { name: 'Instagram', icon: instIcon },
      { name: 'Twitter', icon: twitterIcon },
    ],
  }
);
</script>
<template>
  <footer class="app-footer">
    <div class="content-wrapper flex-box-between">
      <div class="newsletter">
        <span class="footer-title">Join a Newsletter</span>
        <form class="newsletter-form" @submit.prevent>
          <label for="newsletter-email" class="description">Your Email</label>
          <div class="flex-box-default">
            <input
              id="newsletter-email"
              type="email"
              placeholder="your email here"
            />
            <AppButton type="submit"> Subscribe </AppButton>
          </div>
        </form>
        <ul class="socials flex-box-default">
          <li v-for="(social, index) in props.socials" :key="index">
            <a
              href="#"
              class="social-link flex-box-col"
              :aria-label="social.name"
            >
              <img v-if="social.icon" :src="social.icon" :alt="social.name" />
            </a>
          </li>
        </ul>
      </div>
      <div class="footer-links flex-box-default">
        <div v-for="(group, index) in props.linkGroups" :key="index">
          <span class="footer-title">{{ group.title }}</span>
          <ul>
            <li v-for="(link, linkIndex) in group.links" :key="linkIndex">
              <a href="#" class="description">{{ link }}</a>
            </li>
          </ul>
        </div>
      </div>
      <div class="footer-about flex-box-col-between">
        <div>
          <img src="../assets/Logo.svg" alt="logo" />
          <p class="description">
            With a sleek, professional design and user-centric approach, it
            serves as the perfect.
          </p>
        </div>
        <span class="description">Dynamic Corporate Website</span>
      </div>
    </div>
  </footer>
</template>
<style scoped>
.app-footer {
  padding: 100px 0 120px;
  border-top: 1px solid #ffffff1a;
  background: #171717;
}
.app-footer .content-wrapper {
  align-items: stretch;
}
.footer-title {
  display: block;
  margin-bottom: 30px;
  font-size: 20px;
}
.newsletter-form {
  margin-bottom: 40px;
}
.newsletter-form label {
  display: block;
  margin-bottom: 20px;
}
.newsletter-form .flex-box-default {
  gap: 35px;
}
.newsletter-form input {
  width: 300px;
  padding: 18px 20px;
  border: 1px solid #ffffff80;
  border-radius: 10px;
  background: transparent;
  color: #ffffff;
  font-family: inherit;
  font-size: 16px;
}
.newsletter-form input::placeholder {
  color: #ffffffb2;
}
.socials {
  gap: 20px;
}
.social-link {
  justify-content: center;
  width: 60px;
  height: 60px;
  border-radius: 100px;
  background: #142c37;
}
.footer-links {
  align-items: flex-start;
  gap: 140px;
}
.footer-links li:not(:last-child) {
  margin-bottom: 15px;
}
.footer-about {
  max-width: 300px;
  align-items: flex-start;
}
.footer-about img {
  margin-bottom: 25px;
}
@media (max-width: 1200px) {
  .app-footer .content-wrapper {
    flex-wrap: wrap;
    gap: 60px;
  }
}
@media (max-width: 768px) {
  .app-footer {
    padding: 60px 0;
  }
  .app-footer .content-wrapper {
    flex-direction: column;
  }
  .newsletter-form .flex-box-default {
    flex-direction: column;
    align-items: stretch;
    gap: 20px;
  }
  .newsletter-form input {
    width: 100%;
    box-sizing: border-box;
  }
  .footer-links {
    gap: 60px;
  }
  .footer-about {
    max-width: none;
    gap: 30px;
  }
}
</style>
