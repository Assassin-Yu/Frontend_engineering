import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import AppTitle from './AppTitle.vue'

describe('AppTitle', () => {
  it('renders title prop', () => {
    const wrapper = mount(AppTitle, {
      props: {
        title: 'Vue3 Admin Project',
      },
    })
    expect(wrapper.text()).toContain('Vue3 Admin Project')
  })
})
