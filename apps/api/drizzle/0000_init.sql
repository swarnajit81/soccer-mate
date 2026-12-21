CREATE TYPE "public"."soleplate" AS ENUM('FG', 'AG', 'HG', 'TF', 'IC');--> statement-breakpoint
CREATE TYPE "public"."upper_material" AS ENUM('leather', 'synthetic', 'knit');--> statement-breakpoint
CREATE TYPE "public"."foot_width" AS ENUM('narrow', 'standard', 'wide');--> statement-breakpoint
CREATE TABLE "brands" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	CONSTRAINT "brands_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE "shoe_soleplates" (
	"shoe_id" integer NOT NULL,
	"soleplate" "soleplate" NOT NULL,
	CONSTRAINT "shoe_soleplates_shoe_id_soleplate_pk" PRIMARY KEY("shoe_id","soleplate")
);
--> statement-breakpoint
CREATE TABLE "shoes" (
	"id" serial PRIMARY KEY NOT NULL,
	"slug" text NOT NULL,
	"brand_id" integer NOT NULL,
	"model" text NOT NULL,
	"tier" text NOT NULL,
	"upper" "upper_material" NOT NULL,
	"fit" "foot_width" NOT NULL,
	"weight_grams" smallint,
	"release_year" smallint NOT NULL,
	"price_inr" integer NOT NULL,
	"speed" smallint NOT NULL,
	"touch" smallint NOT NULL,
	"control" smallint NOT NULL,
	"comfort" smallint NOT NULL,
	"durability" smallint NOT NULL,
	"protection" smallint NOT NULL,
	"notes" text,
	"verified" boolean DEFAULT false NOT NULL,
	CONSTRAINT "price_positive" CHECK ("shoes"."price_inr" > 0),
	CONSTRAINT "scores_in_range" CHECK ("shoes"."speed" between 1 and 5 and "shoes"."touch" between 1 and 5 and "shoes"."control" between 1 and 5
          and "shoes"."comfort" between 1 and 5 and "shoes"."durability" between 1 and 5 and "shoes"."protection" between 1 and 5)
);
--> statement-breakpoint
ALTER TABLE "shoe_soleplates" ADD CONSTRAINT "shoe_soleplates_shoe_id_shoes_id_fk" FOREIGN KEY ("shoe_id") REFERENCES "public"."shoes"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "shoes" ADD CONSTRAINT "shoes_brand_id_brands_id_fk" FOREIGN KEY ("brand_id") REFERENCES "public"."brands"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "shoes_slug_idx" ON "shoes" USING btree ("slug");