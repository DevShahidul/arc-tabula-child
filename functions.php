<?php

/* Function to enqueue stylesheet from parent theme */
function child_enqueue__parent_scripts() {

    // wp_enqueue_style( 'parent', get_template_directory_uri().'/style.css' );
    wp_enqueue_style( 'tabula-child', get_stylesheet_directory_uri() . '/style.css', array('tabula-style'), '1.0.0' );

    // Enqueue the script
    wp_enqueue_script( 'tabula-child-script', get_stylesheet_directory_uri() . '/script.js', array( ), '1.0.0', true );
    wp_script_add_data( 'tabula-child-script', 'defer', true ); // Add the 'defer' attribute to the script

}
add_action( 'wp_enqueue_scripts', 'child_enqueue__parent_scripts' );