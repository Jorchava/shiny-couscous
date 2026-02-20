<script setup lang="ts">
import HeroBlock from '~/components/blocks/HeroBlock.vue'
import FeatureBlock from '~/components/blocks/FeatureBlock.vue'
import CtaBlock from '~/components/blocks/CtaBlock.vue'

type BlockType = 'hero' | 'feature' | 'cta'

const blockMap = {
  hero: HeroBlock,
  feature: FeatureBlock,
  cta: CtaBlock
} satisfies Record<BlockType, any>

const { getHomepage } = useContent()
const content = getHomepage()

useSeo(content.seo)

const resolveBlock = (type: BlockType) => {
  return blockMap[type]
}
</script>

<template>
    <div>
        <component
            v-for="(block, index) in content.blocks"
            :key="index"
            :is="resolveBlock(block.type as BlockType)"
            v-bind="block"
        />
    </div>
</template>