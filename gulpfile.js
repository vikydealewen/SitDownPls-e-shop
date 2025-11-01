const { src, dest, series, watch } = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const concat = require('gulp-concat');
const htmlMin = require('gulp-htmlmin');
const autoprefixer = require('gulp-autoprefixer');
const cleanCSS = require('gulp-clean-css');
const svgSprite = require('gulp-svg-sprite');
const image = require('gulp-image');
const babel = require('gulp-babel');
const uglify = require('gulp-uglify-es').default;
const notify = require('gulp-notify');
const fileInclude = require('gulp-file-include');
const typograf = require('gulp-typograf');
const sourcemaps = require('gulp-sourcemaps');
const clean = require('gulp-clean');
const del = require('del');
const browserSync = require('browser-sync').create()

const cleanAll = () => {
  return src('dist', { allowEmpty:true })
    .pipe(clean())
}

const resources = () => {
  return src('src/resources/**')
    .pipe(dest('dist'))
}

const styles = () => {
  return src('src/styles/**/*.scss')
    .pipe(sourcemaps.init())
    .pipe(concat('main.css'))
    .pipe(sass({
      silenceDeprecations: ["legacy-js-api"],
    }))
    .pipe(autoprefixer({
      cascade: false,
    }))
    .pipe(cleanCSS({
      level: 2,
    }))
    .pipe(sourcemaps.write())
    .pipe(dest('dist'))
    .pipe(browserSync.stream())
}

const htmlInclude = () => {
  return src('src/*.html')
    .pipe(fileInclude({
      prefix: '@',
      basepath: '@file',
      maxRecursion: 100
    }))
    .pipe(typograf({
      locale: ['ru', 'en-US'],
      disableRule: ['common/punctuation/quote', 'ru/other/phone-number'], 
    }))
    .pipe(dest('dist'))
    .pipe(browserSync.stream())
}

const svgSpritesSymbol = () => {
  return src('src/img/svg/**/*.svg')
    .pipe(svgSprite({
      mode: {
        symbol: {
          sprite: '../sprite1.svg',
          example: true,
          rootviewbox: false
        }
      },
      shape: {
        dimension: {
          attributes: true
        }
      }
    }))
    .pipe(dest('dist/images'))
}

const svgSpritesStack = () => {
  return src('src/img/svg/**/*.svg')
    .pipe(svgSprite({
      mode: {
        stack: {
          sprite: '../sprite2.svg',
          example: true,
          rootviewbox: false
        }
      }
    }))
    .pipe(dest('dist/images'))
}

const images = () => {
  return src([
    'src/img/**/*.webp',
    'src/img/**/*.jpg',
    'src/img/**/*.jpeg',
    'src/img/**/*.png',
    'src/img/*.svg'
  ])
    .pipe(image())
    .pipe(dest('dist/images'))
}

const scripts = () => {
  return src([
    'src/js/components/*.js',
    'src/js/main.js'
  ])
    .pipe(sourcemaps.init())
    .pipe(babel({
      presets: ['@babel/env']
    }))
    .pipe(concat('app.js'))
    .on('error', notify.onError())
    .pipe(sourcemaps.write())
    .pipe(dest('dist'))
    .pipe(browserSync.stream())
}

const watchFiles = () => {
  browserSync.init({
    server: {
      baseDir: 'dist'
    },
    port: 3000
  })

  watch('src/**/*.scss', styles)
  watch('src/**/*.html', htmlInclude)
  watch('src/img/svg/**/*.svg', svgSpritesSymbol, svgSpritesStack)
  watch('src/js/**/*.js', scripts)
  watch('src/resources/**', resources)
}

exports.styles = styles
exports.scripts = scripts
exports.htmlInclude= htmlInclude

exports.default = series(cleanAll, resources, htmlInclude, scripts, styles, images, svgSpritesSymbol, svgSpritesStack, watchFiles);

const stylesBuild = () => {
  return src('src/styles/**/*.scss')
    .pipe(concat('main.css'))
    .pipe(sass({
      silenceDeprecations: ["legacy-js-api"],
    }))
    .pipe(autoprefixer({
      cascade: false,
    }))
    .pipe(cleanCSS({
      level: 2
    }))
    .pipe(dest('dist'))
}

const htmlMinifyBuild = () => {
  return src('src/**/*.html')
    .pipe(htmlMin({
      collapseWhitespace: true,
    }))
    .pipe(dest('dist'))
}

const scriptsBuild = () => {
  return src([
    'src/js/components/**/*.js',
    'src/js/main.js',
  ])
    .pipe(babel({
      presets: ['@babel/env']
    }))
    .pipe(concat('app.js'))
    .pipe(uglify({
      toplevel: true
    }).on('error', notify.onError()))
    .pipe(dest('dist'))
}

exports.stylesBuild = stylesBuild
exports.scriptsBuild = scriptsBuild
exports.htmlMinifyBuild = htmlMinifyBuild;

exports.build = series(cleanAll, htmlInclude, resources, htmlMinifyBuild, scriptsBuild, stylesBuild, images, svgSpritesSymbol, svgSpritesStack, watchFiles)
