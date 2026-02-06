const less = require('gulp-less')
const del = require('del')
const gulp = require('gulp')
const rename = require('gulp-rename')
const cleancss = require('gulp-clean-css')
const babel = require('gulp-babel')
const concat = require('gulp-concat')
const uglify = require('gulp-uglify')
const babelcore = require('@babel/core')
const paths = {
    styles: {
        src: 'src/styles/**/*.less',
        dest: 'dist/css/style.css'
    }, scripts: {
        src: 'src/scripts/**/*.js',
        dest: 'dist/js/'
    }
}





function styles(){
    return gulp.src(paths.styles.src)
    .pipe(less())
    .pipe(cleancss())
    .pipe(gulp.dest(paths.styles.dest))
}
function watch (){
    gulp.watch('src/styles/**/*.less', styles)
    gulp.watch('src/scripts/**/*.js', scripts)

}
//js файлы обработка// 
function scripts() {
 return gulp.src(paths.scripts.src , {
    sourcemaps: true
 })
 .pipe(babel())
 .pipe(uglify())
 .pipe(concat('main.min.js'))
 .pipe(gulp.dest('dist/js/'))

}

exports.styles = styles
exports.watch = watch

exports.scripts = scripts