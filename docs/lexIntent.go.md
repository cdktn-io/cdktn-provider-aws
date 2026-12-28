# `lexIntent` Submodule <a name="`lexIntent` Submodule" id="@cdktn/provider-aws.lexIntent"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### LexIntent <a name="LexIntent" id="@cdktn/provider-aws.lexIntent.LexIntent"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent | aws_lex_intent}.

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.lexIntent.LexIntent.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27/lexintent"

lexintent.NewLexIntent(scope Construct, id *string, config LexIntentConfig) LexIntent
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfig">LexIntentConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-aws.lexIntent.LexIntent.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.lexIntent.LexIntent.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-aws.lexIntent.LexIntent.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentConfig">LexIntentConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.putConclusionStatement">PutConclusionStatement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.putConfirmationPrompt">PutConfirmationPrompt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.putDialogCodeHook">PutDialogCodeHook</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.putFollowUpPrompt">PutFollowUpPrompt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.putFulfillmentActivity">PutFulfillmentActivity</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.putRejectionStatement">PutRejectionStatement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.putSlot">PutSlot</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.putTimeouts">PutTimeouts</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.resetConclusionStatement">ResetConclusionStatement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.resetConfirmationPrompt">ResetConfirmationPrompt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.resetCreateVersion">ResetCreateVersion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.resetDescription">ResetDescription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.resetDialogCodeHook">ResetDialogCodeHook</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.resetFollowUpPrompt">ResetFollowUpPrompt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.resetId">ResetId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.resetParentIntentSignature">ResetParentIntentSignature</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.resetRegion">ResetRegion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.resetRejectionStatement">ResetRejectionStatement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.resetSampleUtterances">ResetSampleUtterances</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.resetSlot">ResetSlot</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.resetTimeouts">ResetTimeouts</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.lexIntent.LexIntent.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-aws.lexIntent.LexIntent.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-aws.lexIntent.LexIntent.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-aws.lexIntent.LexIntent.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-aws.lexIntent.LexIntent.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.lexIntent.LexIntent.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-aws.lexIntent.LexIntent.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-aws.lexIntent.LexIntent.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-aws.lexIntent.LexIntent.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-aws.lexIntent.LexIntent.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-aws.lexIntent.LexIntent.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-aws.lexIntent.LexIntent.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-aws.lexIntent.LexIntent.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-aws.lexIntent.LexIntent.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-aws.lexIntent.LexIntent.addMoveTarget"></a>

```go
func AddMoveTarget(moveTarget *string)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-aws.lexIntent.LexIntent.addMoveTarget.parameter.moveTarget"></a>

- *Type:* *string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.lexIntent.LexIntent.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntent.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.lexIntent.LexIntent.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntent.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.lexIntent.LexIntent.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntent.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.lexIntent.LexIntent.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntent.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.lexIntent.LexIntent.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntent.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.lexIntent.LexIntent.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntent.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.lexIntent.LexIntent.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntent.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.lexIntent.LexIntent.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntent.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.lexIntent.LexIntent.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntent.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-aws.lexIntent.LexIntent.hasResourceMove"></a>

```go
func HasResourceMove() interface{}
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-aws.lexIntent.LexIntent.importFrom"></a>

```go
func ImportFrom(id *string, provider TerraformProvider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.lexIntent.LexIntent.importFrom.parameter.id"></a>

- *Type:* *string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.lexIntent.LexIntent.importFrom.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-aws.lexIntent.LexIntent.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.lexIntent.LexIntent.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.lexIntent.LexIntent.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntent.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-aws.lexIntent.LexIntent.moveFromId"></a>

```go
func MoveFromId(id *string)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.lexIntent.LexIntent.moveFromId.parameter.id"></a>

- *Type:* *string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-aws.lexIntent.LexIntent.moveTo"></a>

```go
func MoveTo(moveTarget *string, index interface{})
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-aws.lexIntent.LexIntent.moveTo.parameter.moveTarget"></a>

- *Type:* *string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-aws.lexIntent.LexIntent.moveTo.parameter.index"></a>

- *Type:* interface{}

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-aws.lexIntent.LexIntent.moveToId"></a>

```go
func MoveToId(id *string)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.lexIntent.LexIntent.moveToId.parameter.id"></a>

- *Type:* *string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutConclusionStatement` <a name="PutConclusionStatement" id="@cdktn/provider-aws.lexIntent.LexIntent.putConclusionStatement"></a>

```go
func PutConclusionStatement(value LexIntentConclusionStatement)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.lexIntent.LexIntent.putConclusionStatement.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentConclusionStatement">LexIntentConclusionStatement</a>

---

##### `PutConfirmationPrompt` <a name="PutConfirmationPrompt" id="@cdktn/provider-aws.lexIntent.LexIntent.putConfirmationPrompt"></a>

```go
func PutConfirmationPrompt(value LexIntentConfirmationPrompt)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.lexIntent.LexIntent.putConfirmationPrompt.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPrompt">LexIntentConfirmationPrompt</a>

---

##### `PutDialogCodeHook` <a name="PutDialogCodeHook" id="@cdktn/provider-aws.lexIntent.LexIntent.putDialogCodeHook"></a>

```go
func PutDialogCodeHook(value LexIntentDialogCodeHook)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.lexIntent.LexIntent.putDialogCodeHook.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHook">LexIntentDialogCodeHook</a>

---

##### `PutFollowUpPrompt` <a name="PutFollowUpPrompt" id="@cdktn/provider-aws.lexIntent.LexIntent.putFollowUpPrompt"></a>

```go
func PutFollowUpPrompt(value LexIntentFollowUpPrompt)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.lexIntent.LexIntent.putFollowUpPrompt.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPrompt">LexIntentFollowUpPrompt</a>

---

##### `PutFulfillmentActivity` <a name="PutFulfillmentActivity" id="@cdktn/provider-aws.lexIntent.LexIntent.putFulfillmentActivity"></a>

```go
func PutFulfillmentActivity(value LexIntentFulfillmentActivity)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.lexIntent.LexIntent.putFulfillmentActivity.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivity">LexIntentFulfillmentActivity</a>

---

##### `PutRejectionStatement` <a name="PutRejectionStatement" id="@cdktn/provider-aws.lexIntent.LexIntent.putRejectionStatement"></a>

```go
func PutRejectionStatement(value LexIntentRejectionStatement)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.lexIntent.LexIntent.putRejectionStatement.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatement">LexIntentRejectionStatement</a>

---

##### `PutSlot` <a name="PutSlot" id="@cdktn/provider-aws.lexIntent.LexIntent.putSlot"></a>

```go
func PutSlot(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.lexIntent.LexIntent.putSlot.parameter.value"></a>

- *Type:* interface{}

---

##### `PutTimeouts` <a name="PutTimeouts" id="@cdktn/provider-aws.lexIntent.LexIntent.putTimeouts"></a>

```go
func PutTimeouts(value LexIntentTimeouts)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.lexIntent.LexIntent.putTimeouts.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentTimeouts">LexIntentTimeouts</a>

---

##### `ResetConclusionStatement` <a name="ResetConclusionStatement" id="@cdktn/provider-aws.lexIntent.LexIntent.resetConclusionStatement"></a>

```go
func ResetConclusionStatement()
```

##### `ResetConfirmationPrompt` <a name="ResetConfirmationPrompt" id="@cdktn/provider-aws.lexIntent.LexIntent.resetConfirmationPrompt"></a>

```go
func ResetConfirmationPrompt()
```

##### `ResetCreateVersion` <a name="ResetCreateVersion" id="@cdktn/provider-aws.lexIntent.LexIntent.resetCreateVersion"></a>

```go
func ResetCreateVersion()
```

##### `ResetDescription` <a name="ResetDescription" id="@cdktn/provider-aws.lexIntent.LexIntent.resetDescription"></a>

```go
func ResetDescription()
```

##### `ResetDialogCodeHook` <a name="ResetDialogCodeHook" id="@cdktn/provider-aws.lexIntent.LexIntent.resetDialogCodeHook"></a>

```go
func ResetDialogCodeHook()
```

##### `ResetFollowUpPrompt` <a name="ResetFollowUpPrompt" id="@cdktn/provider-aws.lexIntent.LexIntent.resetFollowUpPrompt"></a>

```go
func ResetFollowUpPrompt()
```

##### `ResetId` <a name="ResetId" id="@cdktn/provider-aws.lexIntent.LexIntent.resetId"></a>

```go
func ResetId()
```

##### `ResetParentIntentSignature` <a name="ResetParentIntentSignature" id="@cdktn/provider-aws.lexIntent.LexIntent.resetParentIntentSignature"></a>

```go
func ResetParentIntentSignature()
```

##### `ResetRegion` <a name="ResetRegion" id="@cdktn/provider-aws.lexIntent.LexIntent.resetRegion"></a>

```go
func ResetRegion()
```

##### `ResetRejectionStatement` <a name="ResetRejectionStatement" id="@cdktn/provider-aws.lexIntent.LexIntent.resetRejectionStatement"></a>

```go
func ResetRejectionStatement()
```

##### `ResetSampleUtterances` <a name="ResetSampleUtterances" id="@cdktn/provider-aws.lexIntent.LexIntent.resetSampleUtterances"></a>

```go
func ResetSampleUtterances()
```

##### `ResetSlot` <a name="ResetSlot" id="@cdktn/provider-aws.lexIntent.LexIntent.resetSlot"></a>

```go
func ResetSlot()
```

##### `ResetTimeouts` <a name="ResetTimeouts" id="@cdktn/provider-aws.lexIntent.LexIntent.resetTimeouts"></a>

```go
func ResetTimeouts()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a LexIntent resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-aws.lexIntent.LexIntent.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27/lexintent"

lexintent.LexIntent_IsConstruct(x interface{}) *bool
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.lexIntent.LexIntent.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-aws.lexIntent.LexIntent.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27/lexintent"

lexintent.LexIntent_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.lexIntent.LexIntent.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-aws.lexIntent.LexIntent.isTerraformResource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27/lexintent"

lexintent.LexIntent_IsTerraformResource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.lexIntent.LexIntent.isTerraformResource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-aws.lexIntent.LexIntent.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27/lexintent"

lexintent.LexIntent_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a LexIntent resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-aws.lexIntent.LexIntent.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-aws.lexIntent.LexIntent.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the LexIntent to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-aws.lexIntent.LexIntent.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing LexIntent that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.lexIntent.LexIntent.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the LexIntent to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.arn">Arn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.checksum">Checksum</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.conclusionStatement">ConclusionStatement</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference">LexIntentRejectionStatementOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.confirmationPrompt">ConfirmationPrompt</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference">LexIntentConfirmationPromptOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.createdDate">CreatedDate</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.dialogCodeHook">DialogCodeHook</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference">LexIntentDialogCodeHookOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.followUpPrompt">FollowUpPrompt</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference">LexIntentFollowUpPromptOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.fulfillmentActivity">FulfillmentActivity</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference">LexIntentFulfillmentActivityOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.lastUpdatedDate">LastUpdatedDate</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.rejectionStatement">RejectionStatement</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference">LexIntentRejectionStatementOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.slot">Slot</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotList">LexIntentSlotList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.timeouts">Timeouts</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference">LexIntentTimeoutsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.version">Version</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.conclusionStatementInput">ConclusionStatementInput</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConclusionStatement">LexIntentConclusionStatement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.confirmationPromptInput">ConfirmationPromptInput</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPrompt">LexIntentConfirmationPrompt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.createVersionInput">CreateVersionInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.descriptionInput">DescriptionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.dialogCodeHookInput">DialogCodeHookInput</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHook">LexIntentDialogCodeHook</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.followUpPromptInput">FollowUpPromptInput</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPrompt">LexIntentFollowUpPrompt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.fulfillmentActivityInput">FulfillmentActivityInput</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivity">LexIntentFulfillmentActivity</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.idInput">IdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.parentIntentSignatureInput">ParentIntentSignatureInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.regionInput">RegionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.rejectionStatementInput">RejectionStatementInput</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatement">LexIntentRejectionStatement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.sampleUtterancesInput">SampleUtterancesInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.slotInput">SlotInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.timeoutsInput">TimeoutsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.createVersion">CreateVersion</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.description">Description</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.id">Id</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.parentIntentSignature">ParentIntentSignature</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.region">Region</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.sampleUtterances">SampleUtterances</a></code> | <code>*[]*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-aws.lexIntent.LexIntent.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-aws.lexIntent.LexIntent.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.lexIntent.LexIntent.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-aws.lexIntent.LexIntent.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-aws.lexIntent.LexIntent.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-aws.lexIntent.LexIntent.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-aws.lexIntent.LexIntent.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-aws.lexIntent.LexIntent.property.connection"></a>

```go
func Connection() interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-aws.lexIntent.LexIntent.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-aws.lexIntent.LexIntent.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-aws.lexIntent.LexIntent.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-aws.lexIntent.LexIntent.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-aws.lexIntent.LexIntent.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-aws.lexIntent.LexIntent.property.provisioners"></a>

```go
func Provisioners() *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Arn`<sup>Required</sup> <a name="Arn" id="@cdktn/provider-aws.lexIntent.LexIntent.property.arn"></a>

```go
func Arn() *string
```

- *Type:* *string

---

##### `Checksum`<sup>Required</sup> <a name="Checksum" id="@cdktn/provider-aws.lexIntent.LexIntent.property.checksum"></a>

```go
func Checksum() *string
```

- *Type:* *string

---

##### `ConclusionStatement`<sup>Required</sup> <a name="ConclusionStatement" id="@cdktn/provider-aws.lexIntent.LexIntent.property.conclusionStatement"></a>

```go
func ConclusionStatement() LexIntentRejectionStatementOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference">LexIntentRejectionStatementOutputReference</a>

---

##### `ConfirmationPrompt`<sup>Required</sup> <a name="ConfirmationPrompt" id="@cdktn/provider-aws.lexIntent.LexIntent.property.confirmationPrompt"></a>

```go
func ConfirmationPrompt() LexIntentConfirmationPromptOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference">LexIntentConfirmationPromptOutputReference</a>

---

##### `CreatedDate`<sup>Required</sup> <a name="CreatedDate" id="@cdktn/provider-aws.lexIntent.LexIntent.property.createdDate"></a>

```go
func CreatedDate() *string
```

- *Type:* *string

---

##### `DialogCodeHook`<sup>Required</sup> <a name="DialogCodeHook" id="@cdktn/provider-aws.lexIntent.LexIntent.property.dialogCodeHook"></a>

```go
func DialogCodeHook() LexIntentDialogCodeHookOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference">LexIntentDialogCodeHookOutputReference</a>

---

##### `FollowUpPrompt`<sup>Required</sup> <a name="FollowUpPrompt" id="@cdktn/provider-aws.lexIntent.LexIntent.property.followUpPrompt"></a>

```go
func FollowUpPrompt() LexIntentFollowUpPromptOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference">LexIntentFollowUpPromptOutputReference</a>

---

##### `FulfillmentActivity`<sup>Required</sup> <a name="FulfillmentActivity" id="@cdktn/provider-aws.lexIntent.LexIntent.property.fulfillmentActivity"></a>

```go
func FulfillmentActivity() LexIntentFulfillmentActivityOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference">LexIntentFulfillmentActivityOutputReference</a>

---

##### `LastUpdatedDate`<sup>Required</sup> <a name="LastUpdatedDate" id="@cdktn/provider-aws.lexIntent.LexIntent.property.lastUpdatedDate"></a>

```go
func LastUpdatedDate() *string
```

- *Type:* *string

---

##### `RejectionStatement`<sup>Required</sup> <a name="RejectionStatement" id="@cdktn/provider-aws.lexIntent.LexIntent.property.rejectionStatement"></a>

```go
func RejectionStatement() LexIntentRejectionStatementOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference">LexIntentRejectionStatementOutputReference</a>

---

##### `Slot`<sup>Required</sup> <a name="Slot" id="@cdktn/provider-aws.lexIntent.LexIntent.property.slot"></a>

```go
func Slot() LexIntentSlotList
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotList">LexIntentSlotList</a>

---

##### `Timeouts`<sup>Required</sup> <a name="Timeouts" id="@cdktn/provider-aws.lexIntent.LexIntent.property.timeouts"></a>

```go
func Timeouts() LexIntentTimeoutsOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference">LexIntentTimeoutsOutputReference</a>

---

##### `Version`<sup>Required</sup> <a name="Version" id="@cdktn/provider-aws.lexIntent.LexIntent.property.version"></a>

```go
func Version() *string
```

- *Type:* *string

---

##### `ConclusionStatementInput`<sup>Optional</sup> <a name="ConclusionStatementInput" id="@cdktn/provider-aws.lexIntent.LexIntent.property.conclusionStatementInput"></a>

```go
func ConclusionStatementInput() LexIntentConclusionStatement
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentConclusionStatement">LexIntentConclusionStatement</a>

---

##### `ConfirmationPromptInput`<sup>Optional</sup> <a name="ConfirmationPromptInput" id="@cdktn/provider-aws.lexIntent.LexIntent.property.confirmationPromptInput"></a>

```go
func ConfirmationPromptInput() LexIntentConfirmationPrompt
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPrompt">LexIntentConfirmationPrompt</a>

---

##### `CreateVersionInput`<sup>Optional</sup> <a name="CreateVersionInput" id="@cdktn/provider-aws.lexIntent.LexIntent.property.createVersionInput"></a>

```go
func CreateVersionInput() interface{}
```

- *Type:* interface{}

---

##### `DescriptionInput`<sup>Optional</sup> <a name="DescriptionInput" id="@cdktn/provider-aws.lexIntent.LexIntent.property.descriptionInput"></a>

```go
func DescriptionInput() *string
```

- *Type:* *string

---

##### `DialogCodeHookInput`<sup>Optional</sup> <a name="DialogCodeHookInput" id="@cdktn/provider-aws.lexIntent.LexIntent.property.dialogCodeHookInput"></a>

```go
func DialogCodeHookInput() LexIntentDialogCodeHook
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHook">LexIntentDialogCodeHook</a>

---

##### `FollowUpPromptInput`<sup>Optional</sup> <a name="FollowUpPromptInput" id="@cdktn/provider-aws.lexIntent.LexIntent.property.followUpPromptInput"></a>

```go
func FollowUpPromptInput() LexIntentFollowUpPrompt
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPrompt">LexIntentFollowUpPrompt</a>

---

##### `FulfillmentActivityInput`<sup>Optional</sup> <a name="FulfillmentActivityInput" id="@cdktn/provider-aws.lexIntent.LexIntent.property.fulfillmentActivityInput"></a>

```go
func FulfillmentActivityInput() LexIntentFulfillmentActivity
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivity">LexIntentFulfillmentActivity</a>

---

##### `IdInput`<sup>Optional</sup> <a name="IdInput" id="@cdktn/provider-aws.lexIntent.LexIntent.property.idInput"></a>

```go
func IdInput() *string
```

- *Type:* *string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-aws.lexIntent.LexIntent.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `ParentIntentSignatureInput`<sup>Optional</sup> <a name="ParentIntentSignatureInput" id="@cdktn/provider-aws.lexIntent.LexIntent.property.parentIntentSignatureInput"></a>

```go
func ParentIntentSignatureInput() *string
```

- *Type:* *string

---

##### `RegionInput`<sup>Optional</sup> <a name="RegionInput" id="@cdktn/provider-aws.lexIntent.LexIntent.property.regionInput"></a>

```go
func RegionInput() *string
```

- *Type:* *string

---

##### `RejectionStatementInput`<sup>Optional</sup> <a name="RejectionStatementInput" id="@cdktn/provider-aws.lexIntent.LexIntent.property.rejectionStatementInput"></a>

```go
func RejectionStatementInput() LexIntentRejectionStatement
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatement">LexIntentRejectionStatement</a>

---

##### `SampleUtterancesInput`<sup>Optional</sup> <a name="SampleUtterancesInput" id="@cdktn/provider-aws.lexIntent.LexIntent.property.sampleUtterancesInput"></a>

```go
func SampleUtterancesInput() *[]*string
```

- *Type:* *[]*string

---

##### `SlotInput`<sup>Optional</sup> <a name="SlotInput" id="@cdktn/provider-aws.lexIntent.LexIntent.property.slotInput"></a>

```go
func SlotInput() interface{}
```

- *Type:* interface{}

---

##### `TimeoutsInput`<sup>Optional</sup> <a name="TimeoutsInput" id="@cdktn/provider-aws.lexIntent.LexIntent.property.timeoutsInput"></a>

```go
func TimeoutsInput() interface{}
```

- *Type:* interface{}

---

##### `CreateVersion`<sup>Required</sup> <a name="CreateVersion" id="@cdktn/provider-aws.lexIntent.LexIntent.property.createVersion"></a>

```go
func CreateVersion() interface{}
```

- *Type:* interface{}

---

##### `Description`<sup>Required</sup> <a name="Description" id="@cdktn/provider-aws.lexIntent.LexIntent.property.description"></a>

```go
func Description() *string
```

- *Type:* *string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-aws.lexIntent.LexIntent.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-aws.lexIntent.LexIntent.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `ParentIntentSignature`<sup>Required</sup> <a name="ParentIntentSignature" id="@cdktn/provider-aws.lexIntent.LexIntent.property.parentIntentSignature"></a>

```go
func ParentIntentSignature() *string
```

- *Type:* *string

---

##### `Region`<sup>Required</sup> <a name="Region" id="@cdktn/provider-aws.lexIntent.LexIntent.property.region"></a>

```go
func Region() *string
```

- *Type:* *string

---

##### `SampleUtterances`<sup>Required</sup> <a name="SampleUtterances" id="@cdktn/provider-aws.lexIntent.LexIntent.property.sampleUtterances"></a>

```go
func SampleUtterances() *[]*string
```

- *Type:* *[]*string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntent.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-aws.lexIntent.LexIntent.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### LexIntentConclusionStatement <a name="LexIntentConclusionStatement" id="@cdktn/provider-aws.lexIntent.LexIntentConclusionStatement"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.lexIntent.LexIntentConclusionStatement.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27/lexintent"

&lexintent.LexIntentConclusionStatement {
	Message: interface{},
	ResponseCard: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConclusionStatement.property.message">Message</a></code> | <code>interface{}</code> | message block. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConclusionStatement.property.responseCard">ResponseCard</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#response_card \| LexIntent#response_card}. |

---

##### `Message`<sup>Required</sup> <a name="Message" id="@cdktn/provider-aws.lexIntent.LexIntentConclusionStatement.property.message"></a>

```go
Message interface{}
```

- *Type:* interface{}

message block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#message | LexIntent#message}

---

##### `ResponseCard`<sup>Optional</sup> <a name="ResponseCard" id="@cdktn/provider-aws.lexIntent.LexIntentConclusionStatement.property.responseCard"></a>

```go
ResponseCard *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#response_card | LexIntent#response_card}.

---

### LexIntentConclusionStatementMessage <a name="LexIntentConclusionStatementMessage" id="@cdktn/provider-aws.lexIntent.LexIntentConclusionStatementMessage"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.lexIntent.LexIntentConclusionStatementMessage.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27/lexintent"

&lexintent.LexIntentConclusionStatementMessage {
	Content: *string,
	ContentType: *string,
	GroupNumber: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConclusionStatementMessage.property.content">Content</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#content \| LexIntent#content}. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConclusionStatementMessage.property.contentType">ContentType</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#content_type \| LexIntent#content_type}. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConclusionStatementMessage.property.groupNumber">GroupNumber</a></code> | <code>*f64</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#group_number \| LexIntent#group_number}. |

---

##### `Content`<sup>Required</sup> <a name="Content" id="@cdktn/provider-aws.lexIntent.LexIntentConclusionStatementMessage.property.content"></a>

```go
Content *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#content | LexIntent#content}.

---

##### `ContentType`<sup>Required</sup> <a name="ContentType" id="@cdktn/provider-aws.lexIntent.LexIntentConclusionStatementMessage.property.contentType"></a>

```go
ContentType *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#content_type | LexIntent#content_type}.

---

##### `GroupNumber`<sup>Optional</sup> <a name="GroupNumber" id="@cdktn/provider-aws.lexIntent.LexIntentConclusionStatementMessage.property.groupNumber"></a>

```go
GroupNumber *f64
```

- *Type:* *f64

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#group_number | LexIntent#group_number}.

---

### LexIntentConfig <a name="LexIntentConfig" id="@cdktn/provider-aws.lexIntent.LexIntentConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.lexIntent.LexIntentConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27/lexintent"

&lexintent.LexIntentConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	FulfillmentActivity: github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27.lexIntent.LexIntentFulfillmentActivity,
	Name: *string,
	ConclusionStatement: github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27.lexIntent.LexIntentConclusionStatement,
	ConfirmationPrompt: github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27.lexIntent.LexIntentConfirmationPrompt,
	CreateVersion: interface{},
	Description: *string,
	DialogCodeHook: github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27.lexIntent.LexIntentDialogCodeHook,
	FollowUpPrompt: github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27.lexIntent.LexIntentFollowUpPrompt,
	Id: *string,
	ParentIntentSignature: *string,
	Region: *string,
	RejectionStatement: github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27.lexIntent.LexIntentRejectionStatement,
	SampleUtterances: *[]*string,
	Slot: interface{},
	Timeouts: github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27.lexIntent.LexIntentTimeouts,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfig.property.fulfillmentActivity">FulfillmentActivity</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivity">LexIntentFulfillmentActivity</a></code> | fulfillment_activity block. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfig.property.name">Name</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#name \| LexIntent#name}. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfig.property.conclusionStatement">ConclusionStatement</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConclusionStatement">LexIntentConclusionStatement</a></code> | conclusion_statement block. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfig.property.confirmationPrompt">ConfirmationPrompt</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPrompt">LexIntentConfirmationPrompt</a></code> | confirmation_prompt block. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfig.property.createVersion">CreateVersion</a></code> | <code>interface{}</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#create_version \| LexIntent#create_version}. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfig.property.description">Description</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#description \| LexIntent#description}. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfig.property.dialogCodeHook">DialogCodeHook</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHook">LexIntentDialogCodeHook</a></code> | dialog_code_hook block. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfig.property.followUpPrompt">FollowUpPrompt</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPrompt">LexIntentFollowUpPrompt</a></code> | follow_up_prompt block. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfig.property.id">Id</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#id \| LexIntent#id}. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfig.property.parentIntentSignature">ParentIntentSignature</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#parent_intent_signature \| LexIntent#parent_intent_signature}. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfig.property.region">Region</a></code> | <code>*string</code> | Region where this resource will be [managed](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints). Defaults to the Region set in the [provider configuration](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#aws-configuration-reference). |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfig.property.rejectionStatement">RejectionStatement</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatement">LexIntentRejectionStatement</a></code> | rejection_statement block. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfig.property.sampleUtterances">SampleUtterances</a></code> | <code>*[]*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#sample_utterances \| LexIntent#sample_utterances}. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfig.property.slot">Slot</a></code> | <code>interface{}</code> | slot block. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfig.property.timeouts">Timeouts</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentTimeouts">LexIntentTimeouts</a></code> | timeouts block. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-aws.lexIntent.LexIntentConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-aws.lexIntent.LexIntentConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-aws.lexIntent.LexIntentConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-aws.lexIntent.LexIntentConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-aws.lexIntent.LexIntentConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-aws.lexIntent.LexIntentConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-aws.lexIntent.LexIntentConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `FulfillmentActivity`<sup>Required</sup> <a name="FulfillmentActivity" id="@cdktn/provider-aws.lexIntent.LexIntentConfig.property.fulfillmentActivity"></a>

```go
FulfillmentActivity LexIntentFulfillmentActivity
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivity">LexIntentFulfillmentActivity</a>

fulfillment_activity block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#fulfillment_activity | LexIntent#fulfillment_activity}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-aws.lexIntent.LexIntentConfig.property.name"></a>

```go
Name *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#name | LexIntent#name}.

---

##### `ConclusionStatement`<sup>Optional</sup> <a name="ConclusionStatement" id="@cdktn/provider-aws.lexIntent.LexIntentConfig.property.conclusionStatement"></a>

```go
ConclusionStatement LexIntentConclusionStatement
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentConclusionStatement">LexIntentConclusionStatement</a>

conclusion_statement block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#conclusion_statement | LexIntent#conclusion_statement}

---

##### `ConfirmationPrompt`<sup>Optional</sup> <a name="ConfirmationPrompt" id="@cdktn/provider-aws.lexIntent.LexIntentConfig.property.confirmationPrompt"></a>

```go
ConfirmationPrompt LexIntentConfirmationPrompt
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPrompt">LexIntentConfirmationPrompt</a>

confirmation_prompt block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#confirmation_prompt | LexIntent#confirmation_prompt}

---

##### `CreateVersion`<sup>Optional</sup> <a name="CreateVersion" id="@cdktn/provider-aws.lexIntent.LexIntentConfig.property.createVersion"></a>

```go
CreateVersion interface{}
```

- *Type:* interface{}

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#create_version | LexIntent#create_version}.

---

##### `Description`<sup>Optional</sup> <a name="Description" id="@cdktn/provider-aws.lexIntent.LexIntentConfig.property.description"></a>

```go
Description *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#description | LexIntent#description}.

---

##### `DialogCodeHook`<sup>Optional</sup> <a name="DialogCodeHook" id="@cdktn/provider-aws.lexIntent.LexIntentConfig.property.dialogCodeHook"></a>

```go
DialogCodeHook LexIntentDialogCodeHook
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHook">LexIntentDialogCodeHook</a>

dialog_code_hook block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#dialog_code_hook | LexIntent#dialog_code_hook}

---

##### `FollowUpPrompt`<sup>Optional</sup> <a name="FollowUpPrompt" id="@cdktn/provider-aws.lexIntent.LexIntentConfig.property.followUpPrompt"></a>

```go
FollowUpPrompt LexIntentFollowUpPrompt
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPrompt">LexIntentFollowUpPrompt</a>

follow_up_prompt block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#follow_up_prompt | LexIntent#follow_up_prompt}

---

##### `Id`<sup>Optional</sup> <a name="Id" id="@cdktn/provider-aws.lexIntent.LexIntentConfig.property.id"></a>

```go
Id *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#id | LexIntent#id}.

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `ParentIntentSignature`<sup>Optional</sup> <a name="ParentIntentSignature" id="@cdktn/provider-aws.lexIntent.LexIntentConfig.property.parentIntentSignature"></a>

```go
ParentIntentSignature *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#parent_intent_signature | LexIntent#parent_intent_signature}.

---

##### `Region`<sup>Optional</sup> <a name="Region" id="@cdktn/provider-aws.lexIntent.LexIntentConfig.property.region"></a>

```go
Region *string
```

- *Type:* *string

Region where this resource will be [managed](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints). Defaults to the Region set in the [provider configuration](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#aws-configuration-reference).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#region | LexIntent#region}

---

##### `RejectionStatement`<sup>Optional</sup> <a name="RejectionStatement" id="@cdktn/provider-aws.lexIntent.LexIntentConfig.property.rejectionStatement"></a>

```go
RejectionStatement LexIntentRejectionStatement
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatement">LexIntentRejectionStatement</a>

rejection_statement block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#rejection_statement | LexIntent#rejection_statement}

---

##### `SampleUtterances`<sup>Optional</sup> <a name="SampleUtterances" id="@cdktn/provider-aws.lexIntent.LexIntentConfig.property.sampleUtterances"></a>

```go
SampleUtterances *[]*string
```

- *Type:* *[]*string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#sample_utterances | LexIntent#sample_utterances}.

---

##### `Slot`<sup>Optional</sup> <a name="Slot" id="@cdktn/provider-aws.lexIntent.LexIntentConfig.property.slot"></a>

```go
Slot interface{}
```

- *Type:* interface{}

slot block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#slot | LexIntent#slot}

---

##### `Timeouts`<sup>Optional</sup> <a name="Timeouts" id="@cdktn/provider-aws.lexIntent.LexIntentConfig.property.timeouts"></a>

```go
Timeouts LexIntentTimeouts
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentTimeouts">LexIntentTimeouts</a>

timeouts block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#timeouts | LexIntent#timeouts}

---

### LexIntentConfirmationPrompt <a name="LexIntentConfirmationPrompt" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPrompt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPrompt.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27/lexintent"

&lexintent.LexIntentConfirmationPrompt {
	MaxAttempts: *f64,
	Message: interface{},
	ResponseCard: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPrompt.property.maxAttempts">MaxAttempts</a></code> | <code>*f64</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#max_attempts \| LexIntent#max_attempts}. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPrompt.property.message">Message</a></code> | <code>interface{}</code> | message block. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPrompt.property.responseCard">ResponseCard</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#response_card \| LexIntent#response_card}. |

---

##### `MaxAttempts`<sup>Required</sup> <a name="MaxAttempts" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPrompt.property.maxAttempts"></a>

```go
MaxAttempts *f64
```

- *Type:* *f64

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#max_attempts | LexIntent#max_attempts}.

---

##### `Message`<sup>Required</sup> <a name="Message" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPrompt.property.message"></a>

```go
Message interface{}
```

- *Type:* interface{}

message block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#message | LexIntent#message}

---

##### `ResponseCard`<sup>Optional</sup> <a name="ResponseCard" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPrompt.property.responseCard"></a>

```go
ResponseCard *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#response_card | LexIntent#response_card}.

---

### LexIntentConfirmationPromptMessage <a name="LexIntentConfirmationPromptMessage" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessage"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessage.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27/lexintent"

&lexintent.LexIntentConfirmationPromptMessage {
	Content: *string,
	ContentType: *string,
	GroupNumber: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessage.property.content">Content</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#content \| LexIntent#content}. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessage.property.contentType">ContentType</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#content_type \| LexIntent#content_type}. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessage.property.groupNumber">GroupNumber</a></code> | <code>*f64</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#group_number \| LexIntent#group_number}. |

---

##### `Content`<sup>Required</sup> <a name="Content" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessage.property.content"></a>

```go
Content *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#content | LexIntent#content}.

---

##### `ContentType`<sup>Required</sup> <a name="ContentType" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessage.property.contentType"></a>

```go
ContentType *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#content_type | LexIntent#content_type}.

---

##### `GroupNumber`<sup>Optional</sup> <a name="GroupNumber" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessage.property.groupNumber"></a>

```go
GroupNumber *f64
```

- *Type:* *f64

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#group_number | LexIntent#group_number}.

---

### LexIntentDialogCodeHook <a name="LexIntentDialogCodeHook" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHook"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHook.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27/lexintent"

&lexintent.LexIntentDialogCodeHook {
	MessageVersion: *string,
	Uri: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHook.property.messageVersion">MessageVersion</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#message_version \| LexIntent#message_version}. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHook.property.uri">Uri</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#uri \| LexIntent#uri}. |

---

##### `MessageVersion`<sup>Required</sup> <a name="MessageVersion" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHook.property.messageVersion"></a>

```go
MessageVersion *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#message_version | LexIntent#message_version}.

---

##### `Uri`<sup>Required</sup> <a name="Uri" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHook.property.uri"></a>

```go
Uri *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#uri | LexIntent#uri}.

---

### LexIntentFollowUpPrompt <a name="LexIntentFollowUpPrompt" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPrompt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPrompt.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27/lexintent"

&lexintent.LexIntentFollowUpPrompt {
	Prompt: github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27.lexIntent.LexIntentFollowUpPromptPrompt,
	RejectionStatement: github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27.lexIntent.LexIntentFollowUpPromptRejectionStatement,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPrompt.property.prompt">Prompt</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptPrompt">LexIntentFollowUpPromptPrompt</a></code> | prompt block. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPrompt.property.rejectionStatement">RejectionStatement</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptRejectionStatement">LexIntentFollowUpPromptRejectionStatement</a></code> | rejection_statement block. |

---

##### `Prompt`<sup>Required</sup> <a name="Prompt" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPrompt.property.prompt"></a>

```go
Prompt LexIntentFollowUpPromptPrompt
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptPrompt">LexIntentFollowUpPromptPrompt</a>

prompt block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#prompt | LexIntent#prompt}

---

##### `RejectionStatement`<sup>Required</sup> <a name="RejectionStatement" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPrompt.property.rejectionStatement"></a>

```go
RejectionStatement LexIntentFollowUpPromptRejectionStatement
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptRejectionStatement">LexIntentFollowUpPromptRejectionStatement</a>

rejection_statement block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#rejection_statement | LexIntent#rejection_statement}

---

### LexIntentFollowUpPromptPrompt <a name="LexIntentFollowUpPromptPrompt" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptPrompt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptPrompt.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27/lexintent"

&lexintent.LexIntentFollowUpPromptPrompt {
	MaxAttempts: *f64,
	Message: interface{},
	ResponseCard: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptPrompt.property.maxAttempts">MaxAttempts</a></code> | <code>*f64</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#max_attempts \| LexIntent#max_attempts}. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptPrompt.property.message">Message</a></code> | <code>interface{}</code> | message block. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptPrompt.property.responseCard">ResponseCard</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#response_card \| LexIntent#response_card}. |

---

##### `MaxAttempts`<sup>Required</sup> <a name="MaxAttempts" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptPrompt.property.maxAttempts"></a>

```go
MaxAttempts *f64
```

- *Type:* *f64

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#max_attempts | LexIntent#max_attempts}.

---

##### `Message`<sup>Required</sup> <a name="Message" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptPrompt.property.message"></a>

```go
Message interface{}
```

- *Type:* interface{}

message block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#message | LexIntent#message}

---

##### `ResponseCard`<sup>Optional</sup> <a name="ResponseCard" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptPrompt.property.responseCard"></a>

```go
ResponseCard *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#response_card | LexIntent#response_card}.

---

### LexIntentFollowUpPromptPromptMessage <a name="LexIntentFollowUpPromptPromptMessage" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptPromptMessage"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptPromptMessage.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27/lexintent"

&lexintent.LexIntentFollowUpPromptPromptMessage {
	Content: *string,
	ContentType: *string,
	GroupNumber: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptPromptMessage.property.content">Content</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#content \| LexIntent#content}. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptPromptMessage.property.contentType">ContentType</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#content_type \| LexIntent#content_type}. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptPromptMessage.property.groupNumber">GroupNumber</a></code> | <code>*f64</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#group_number \| LexIntent#group_number}. |

---

##### `Content`<sup>Required</sup> <a name="Content" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptPromptMessage.property.content"></a>

```go
Content *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#content | LexIntent#content}.

---

##### `ContentType`<sup>Required</sup> <a name="ContentType" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptPromptMessage.property.contentType"></a>

```go
ContentType *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#content_type | LexIntent#content_type}.

---

##### `GroupNumber`<sup>Optional</sup> <a name="GroupNumber" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptPromptMessage.property.groupNumber"></a>

```go
GroupNumber *f64
```

- *Type:* *f64

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#group_number | LexIntent#group_number}.

---

### LexIntentFollowUpPromptRejectionStatement <a name="LexIntentFollowUpPromptRejectionStatement" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptRejectionStatement"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptRejectionStatement.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27/lexintent"

&lexintent.LexIntentFollowUpPromptRejectionStatement {
	Message: interface{},
	ResponseCard: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptRejectionStatement.property.message">Message</a></code> | <code>interface{}</code> | message block. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptRejectionStatement.property.responseCard">ResponseCard</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#response_card \| LexIntent#response_card}. |

---

##### `Message`<sup>Required</sup> <a name="Message" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptRejectionStatement.property.message"></a>

```go
Message interface{}
```

- *Type:* interface{}

message block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#message | LexIntent#message}

---

##### `ResponseCard`<sup>Optional</sup> <a name="ResponseCard" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptRejectionStatement.property.responseCard"></a>

```go
ResponseCard *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#response_card | LexIntent#response_card}.

---

### LexIntentFollowUpPromptRejectionStatementMessage <a name="LexIntentFollowUpPromptRejectionStatementMessage" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptRejectionStatementMessage"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptRejectionStatementMessage.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27/lexintent"

&lexintent.LexIntentFollowUpPromptRejectionStatementMessage {
	Content: *string,
	ContentType: *string,
	GroupNumber: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptRejectionStatementMessage.property.content">Content</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#content \| LexIntent#content}. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptRejectionStatementMessage.property.contentType">ContentType</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#content_type \| LexIntent#content_type}. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptRejectionStatementMessage.property.groupNumber">GroupNumber</a></code> | <code>*f64</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#group_number \| LexIntent#group_number}. |

---

##### `Content`<sup>Required</sup> <a name="Content" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptRejectionStatementMessage.property.content"></a>

```go
Content *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#content | LexIntent#content}.

---

##### `ContentType`<sup>Required</sup> <a name="ContentType" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptRejectionStatementMessage.property.contentType"></a>

```go
ContentType *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#content_type | LexIntent#content_type}.

---

##### `GroupNumber`<sup>Optional</sup> <a name="GroupNumber" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptRejectionStatementMessage.property.groupNumber"></a>

```go
GroupNumber *f64
```

- *Type:* *f64

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#group_number | LexIntent#group_number}.

---

### LexIntentFulfillmentActivity <a name="LexIntentFulfillmentActivity" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivity"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivity.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27/lexintent"

&lexintent.LexIntentFulfillmentActivity {
	Type: *string,
	CodeHook: github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27.lexIntent.LexIntentFulfillmentActivityCodeHook,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivity.property.type">Type</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#type \| LexIntent#type}. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivity.property.codeHook">CodeHook</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityCodeHook">LexIntentFulfillmentActivityCodeHook</a></code> | code_hook block. |

---

##### `Type`<sup>Required</sup> <a name="Type" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivity.property.type"></a>

```go
Type *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#type | LexIntent#type}.

---

##### `CodeHook`<sup>Optional</sup> <a name="CodeHook" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivity.property.codeHook"></a>

```go
CodeHook LexIntentFulfillmentActivityCodeHook
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityCodeHook">LexIntentFulfillmentActivityCodeHook</a>

code_hook block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#code_hook | LexIntent#code_hook}

---

### LexIntentFulfillmentActivityCodeHook <a name="LexIntentFulfillmentActivityCodeHook" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityCodeHook"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityCodeHook.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27/lexintent"

&lexintent.LexIntentFulfillmentActivityCodeHook {
	MessageVersion: *string,
	Uri: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityCodeHook.property.messageVersion">MessageVersion</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#message_version \| LexIntent#message_version}. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityCodeHook.property.uri">Uri</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#uri \| LexIntent#uri}. |

---

##### `MessageVersion`<sup>Required</sup> <a name="MessageVersion" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityCodeHook.property.messageVersion"></a>

```go
MessageVersion *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#message_version | LexIntent#message_version}.

---

##### `Uri`<sup>Required</sup> <a name="Uri" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityCodeHook.property.uri"></a>

```go
Uri *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#uri | LexIntent#uri}.

---

### LexIntentRejectionStatement <a name="LexIntentRejectionStatement" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatement"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatement.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27/lexintent"

&lexintent.LexIntentRejectionStatement {
	Message: interface{},
	ResponseCard: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatement.property.message">Message</a></code> | <code>interface{}</code> | message block. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatement.property.responseCard">ResponseCard</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#response_card \| LexIntent#response_card}. |

---

##### `Message`<sup>Required</sup> <a name="Message" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatement.property.message"></a>

```go
Message interface{}
```

- *Type:* interface{}

message block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#message | LexIntent#message}

---

##### `ResponseCard`<sup>Optional</sup> <a name="ResponseCard" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatement.property.responseCard"></a>

```go
ResponseCard *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#response_card | LexIntent#response_card}.

---

### LexIntentRejectionStatementMessage <a name="LexIntentRejectionStatementMessage" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementMessage"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementMessage.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27/lexintent"

&lexintent.LexIntentRejectionStatementMessage {
	Content: *string,
	ContentType: *string,
	GroupNumber: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementMessage.property.content">Content</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#content \| LexIntent#content}. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementMessage.property.contentType">ContentType</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#content_type \| LexIntent#content_type}. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementMessage.property.groupNumber">GroupNumber</a></code> | <code>*f64</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#group_number \| LexIntent#group_number}. |

---

##### `Content`<sup>Required</sup> <a name="Content" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementMessage.property.content"></a>

```go
Content *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#content | LexIntent#content}.

---

##### `ContentType`<sup>Required</sup> <a name="ContentType" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementMessage.property.contentType"></a>

```go
ContentType *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#content_type | LexIntent#content_type}.

---

##### `GroupNumber`<sup>Optional</sup> <a name="GroupNumber" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementMessage.property.groupNumber"></a>

```go
GroupNumber *f64
```

- *Type:* *f64

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#group_number | LexIntent#group_number}.

---

### LexIntentSlot <a name="LexIntentSlot" id="@cdktn/provider-aws.lexIntent.LexIntentSlot"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.lexIntent.LexIntentSlot.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27/lexintent"

&lexintent.LexIntentSlot {
	Name: *string,
	SlotConstraint: *string,
	SlotType: *string,
	Description: *string,
	Priority: *f64,
	ResponseCard: *string,
	SampleUtterances: *[]*string,
	SlotTypeVersion: *string,
	ValueElicitationPrompt: github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27.lexIntent.LexIntentSlotValueElicitationPrompt,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlot.property.name">Name</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#name \| LexIntent#name}. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlot.property.slotConstraint">SlotConstraint</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#slot_constraint \| LexIntent#slot_constraint}. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlot.property.slotType">SlotType</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#slot_type \| LexIntent#slot_type}. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlot.property.description">Description</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#description \| LexIntent#description}. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlot.property.priority">Priority</a></code> | <code>*f64</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#priority \| LexIntent#priority}. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlot.property.responseCard">ResponseCard</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#response_card \| LexIntent#response_card}. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlot.property.sampleUtterances">SampleUtterances</a></code> | <code>*[]*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#sample_utterances \| LexIntent#sample_utterances}. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlot.property.slotTypeVersion">SlotTypeVersion</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#slot_type_version \| LexIntent#slot_type_version}. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlot.property.valueElicitationPrompt">ValueElicitationPrompt</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotValueElicitationPrompt">LexIntentSlotValueElicitationPrompt</a></code> | value_elicitation_prompt block. |

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-aws.lexIntent.LexIntentSlot.property.name"></a>

```go
Name *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#name | LexIntent#name}.

---

##### `SlotConstraint`<sup>Required</sup> <a name="SlotConstraint" id="@cdktn/provider-aws.lexIntent.LexIntentSlot.property.slotConstraint"></a>

```go
SlotConstraint *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#slot_constraint | LexIntent#slot_constraint}.

---

##### `SlotType`<sup>Required</sup> <a name="SlotType" id="@cdktn/provider-aws.lexIntent.LexIntentSlot.property.slotType"></a>

```go
SlotType *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#slot_type | LexIntent#slot_type}.

---

##### `Description`<sup>Optional</sup> <a name="Description" id="@cdktn/provider-aws.lexIntent.LexIntentSlot.property.description"></a>

```go
Description *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#description | LexIntent#description}.

---

##### `Priority`<sup>Optional</sup> <a name="Priority" id="@cdktn/provider-aws.lexIntent.LexIntentSlot.property.priority"></a>

```go
Priority *f64
```

- *Type:* *f64

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#priority | LexIntent#priority}.

---

##### `ResponseCard`<sup>Optional</sup> <a name="ResponseCard" id="@cdktn/provider-aws.lexIntent.LexIntentSlot.property.responseCard"></a>

```go
ResponseCard *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#response_card | LexIntent#response_card}.

---

##### `SampleUtterances`<sup>Optional</sup> <a name="SampleUtterances" id="@cdktn/provider-aws.lexIntent.LexIntentSlot.property.sampleUtterances"></a>

```go
SampleUtterances *[]*string
```

- *Type:* *[]*string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#sample_utterances | LexIntent#sample_utterances}.

---

##### `SlotTypeVersion`<sup>Optional</sup> <a name="SlotTypeVersion" id="@cdktn/provider-aws.lexIntent.LexIntentSlot.property.slotTypeVersion"></a>

```go
SlotTypeVersion *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#slot_type_version | LexIntent#slot_type_version}.

---

##### `ValueElicitationPrompt`<sup>Optional</sup> <a name="ValueElicitationPrompt" id="@cdktn/provider-aws.lexIntent.LexIntentSlot.property.valueElicitationPrompt"></a>

```go
ValueElicitationPrompt LexIntentSlotValueElicitationPrompt
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotValueElicitationPrompt">LexIntentSlotValueElicitationPrompt</a>

value_elicitation_prompt block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#value_elicitation_prompt | LexIntent#value_elicitation_prompt}

---

### LexIntentSlotValueElicitationPrompt <a name="LexIntentSlotValueElicitationPrompt" id="@cdktn/provider-aws.lexIntent.LexIntentSlotValueElicitationPrompt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.lexIntent.LexIntentSlotValueElicitationPrompt.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27/lexintent"

&lexintent.LexIntentSlotValueElicitationPrompt {
	MaxAttempts: *f64,
	Message: interface{},
	ResponseCard: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotValueElicitationPrompt.property.maxAttempts">MaxAttempts</a></code> | <code>*f64</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#max_attempts \| LexIntent#max_attempts}. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotValueElicitationPrompt.property.message">Message</a></code> | <code>interface{}</code> | message block. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotValueElicitationPrompt.property.responseCard">ResponseCard</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#response_card \| LexIntent#response_card}. |

---

##### `MaxAttempts`<sup>Required</sup> <a name="MaxAttempts" id="@cdktn/provider-aws.lexIntent.LexIntentSlotValueElicitationPrompt.property.maxAttempts"></a>

```go
MaxAttempts *f64
```

- *Type:* *f64

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#max_attempts | LexIntent#max_attempts}.

---

##### `Message`<sup>Required</sup> <a name="Message" id="@cdktn/provider-aws.lexIntent.LexIntentSlotValueElicitationPrompt.property.message"></a>

```go
Message interface{}
```

- *Type:* interface{}

message block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#message | LexIntent#message}

---

##### `ResponseCard`<sup>Optional</sup> <a name="ResponseCard" id="@cdktn/provider-aws.lexIntent.LexIntentSlotValueElicitationPrompt.property.responseCard"></a>

```go
ResponseCard *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#response_card | LexIntent#response_card}.

---

### LexIntentSlotValueElicitationPromptMessage <a name="LexIntentSlotValueElicitationPromptMessage" id="@cdktn/provider-aws.lexIntent.LexIntentSlotValueElicitationPromptMessage"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.lexIntent.LexIntentSlotValueElicitationPromptMessage.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27/lexintent"

&lexintent.LexIntentSlotValueElicitationPromptMessage {
	Content: *string,
	ContentType: *string,
	GroupNumber: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotValueElicitationPromptMessage.property.content">Content</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#content \| LexIntent#content}. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotValueElicitationPromptMessage.property.contentType">ContentType</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#content_type \| LexIntent#content_type}. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotValueElicitationPromptMessage.property.groupNumber">GroupNumber</a></code> | <code>*f64</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#group_number \| LexIntent#group_number}. |

---

##### `Content`<sup>Required</sup> <a name="Content" id="@cdktn/provider-aws.lexIntent.LexIntentSlotValueElicitationPromptMessage.property.content"></a>

```go
Content *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#content | LexIntent#content}.

---

##### `ContentType`<sup>Required</sup> <a name="ContentType" id="@cdktn/provider-aws.lexIntent.LexIntentSlotValueElicitationPromptMessage.property.contentType"></a>

```go
ContentType *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#content_type | LexIntent#content_type}.

---

##### `GroupNumber`<sup>Optional</sup> <a name="GroupNumber" id="@cdktn/provider-aws.lexIntent.LexIntentSlotValueElicitationPromptMessage.property.groupNumber"></a>

```go
GroupNumber *f64
```

- *Type:* *f64

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#group_number | LexIntent#group_number}.

---

### LexIntentTimeouts <a name="LexIntentTimeouts" id="@cdktn/provider-aws.lexIntent.LexIntentTimeouts"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.lexIntent.LexIntentTimeouts.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27/lexintent"

&lexintent.LexIntentTimeouts {
	Create: *string,
	Delete: *string,
	Update: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentTimeouts.property.create">Create</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#create \| LexIntent#create}. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentTimeouts.property.delete">Delete</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#delete \| LexIntent#delete}. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentTimeouts.property.update">Update</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#update \| LexIntent#update}. |

---

##### `Create`<sup>Optional</sup> <a name="Create" id="@cdktn/provider-aws.lexIntent.LexIntentTimeouts.property.create"></a>

```go
Create *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#create | LexIntent#create}.

---

##### `Delete`<sup>Optional</sup> <a name="Delete" id="@cdktn/provider-aws.lexIntent.LexIntentTimeouts.property.delete"></a>

```go
Delete *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#delete | LexIntent#delete}.

---

##### `Update`<sup>Optional</sup> <a name="Update" id="@cdktn/provider-aws.lexIntent.LexIntentTimeouts.property.update"></a>

```go
Update *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/lex_intent#update | LexIntent#update}.

---

## Classes <a name="Classes" id="Classes"></a>

### LexIntentConfirmationPromptMessageList <a name="LexIntentConfirmationPromptMessageList" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27/lexintent"

lexintent.NewLexIntentConfirmationPromptMessageList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) LexIntentConfirmationPromptMessageList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageList.get"></a>

```go
func Get(index *f64) LexIntentConfirmationPromptMessageOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### LexIntentConfirmationPromptMessageOutputReference <a name="LexIntentConfirmationPromptMessageOutputReference" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27/lexintent"

lexintent.NewLexIntentConfirmationPromptMessageOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) LexIntentConfirmationPromptMessageOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.resetGroupNumber">ResetGroupNumber</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetGroupNumber` <a name="ResetGroupNumber" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.resetGroupNumber"></a>

```go
func ResetGroupNumber()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.property.contentInput">ContentInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.property.contentTypeInput">ContentTypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.property.groupNumberInput">GroupNumberInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.property.content">Content</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.property.contentType">ContentType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.property.groupNumber">GroupNumber</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ContentInput`<sup>Optional</sup> <a name="ContentInput" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.property.contentInput"></a>

```go
func ContentInput() *string
```

- *Type:* *string

---

##### `ContentTypeInput`<sup>Optional</sup> <a name="ContentTypeInput" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.property.contentTypeInput"></a>

```go
func ContentTypeInput() *string
```

- *Type:* *string

---

##### `GroupNumberInput`<sup>Optional</sup> <a name="GroupNumberInput" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.property.groupNumberInput"></a>

```go
func GroupNumberInput() *f64
```

- *Type:* *f64

---

##### `Content`<sup>Required</sup> <a name="Content" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.property.content"></a>

```go
func Content() *string
```

- *Type:* *string

---

##### `ContentType`<sup>Required</sup> <a name="ContentType" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.property.contentType"></a>

```go
func ContentType() *string
```

- *Type:* *string

---

##### `GroupNumber`<sup>Required</sup> <a name="GroupNumber" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.property.groupNumber"></a>

```go
func GroupNumber() *f64
```

- *Type:* *f64

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### LexIntentConfirmationPromptOutputReference <a name="LexIntentConfirmationPromptOutputReference" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27/lexintent"

lexintent.NewLexIntentConfirmationPromptOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) LexIntentConfirmationPromptOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.putMessage">PutMessage</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.resetResponseCard">ResetResponseCard</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutMessage` <a name="PutMessage" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.putMessage"></a>

```go
func PutMessage(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.putMessage.parameter.value"></a>

- *Type:* interface{}

---

##### `ResetResponseCard` <a name="ResetResponseCard" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.resetResponseCard"></a>

```go
func ResetResponseCard()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.property.message">Message</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageList">LexIntentConfirmationPromptMessageList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.property.maxAttemptsInput">MaxAttemptsInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.property.messageInput">MessageInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.property.responseCardInput">ResponseCardInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.property.maxAttempts">MaxAttempts</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.property.responseCard">ResponseCard</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPrompt">LexIntentConfirmationPrompt</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Message`<sup>Required</sup> <a name="Message" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.property.message"></a>

```go
func Message() LexIntentConfirmationPromptMessageList
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageList">LexIntentConfirmationPromptMessageList</a>

---

##### `MaxAttemptsInput`<sup>Optional</sup> <a name="MaxAttemptsInput" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.property.maxAttemptsInput"></a>

```go
func MaxAttemptsInput() *f64
```

- *Type:* *f64

---

##### `MessageInput`<sup>Optional</sup> <a name="MessageInput" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.property.messageInput"></a>

```go
func MessageInput() interface{}
```

- *Type:* interface{}

---

##### `ResponseCardInput`<sup>Optional</sup> <a name="ResponseCardInput" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.property.responseCardInput"></a>

```go
func ResponseCardInput() *string
```

- *Type:* *string

---

##### `MaxAttempts`<sup>Required</sup> <a name="MaxAttempts" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.property.maxAttempts"></a>

```go
func MaxAttempts() *f64
```

- *Type:* *f64

---

##### `ResponseCard`<sup>Required</sup> <a name="ResponseCard" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.property.responseCard"></a>

```go
func ResponseCard() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference.property.internalValue"></a>

```go
func InternalValue() LexIntentConfirmationPrompt
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPrompt">LexIntentConfirmationPrompt</a>

---


### LexIntentDialogCodeHookOutputReference <a name="LexIntentDialogCodeHookOutputReference" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27/lexintent"

lexintent.NewLexIntentDialogCodeHookOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) LexIntentDialogCodeHookOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.property.messageVersionInput">MessageVersionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.property.uriInput">UriInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.property.messageVersion">MessageVersion</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.property.uri">Uri</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHook">LexIntentDialogCodeHook</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `MessageVersionInput`<sup>Optional</sup> <a name="MessageVersionInput" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.property.messageVersionInput"></a>

```go
func MessageVersionInput() *string
```

- *Type:* *string

---

##### `UriInput`<sup>Optional</sup> <a name="UriInput" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.property.uriInput"></a>

```go
func UriInput() *string
```

- *Type:* *string

---

##### `MessageVersion`<sup>Required</sup> <a name="MessageVersion" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.property.messageVersion"></a>

```go
func MessageVersion() *string
```

- *Type:* *string

---

##### `Uri`<sup>Required</sup> <a name="Uri" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.property.uri"></a>

```go
func Uri() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference.property.internalValue"></a>

```go
func InternalValue() LexIntentDialogCodeHook
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHook">LexIntentDialogCodeHook</a>

---


### LexIntentFollowUpPromptOutputReference <a name="LexIntentFollowUpPromptOutputReference" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27/lexintent"

lexintent.NewLexIntentFollowUpPromptOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) LexIntentFollowUpPromptOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.putPrompt">PutPrompt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.putRejectionStatement">PutRejectionStatement</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutPrompt` <a name="PutPrompt" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.putPrompt"></a>

```go
func PutPrompt(value LexIntentFollowUpPromptPrompt)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.putPrompt.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptPrompt">LexIntentFollowUpPromptPrompt</a>

---

##### `PutRejectionStatement` <a name="PutRejectionStatement" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.putRejectionStatement"></a>

```go
func PutRejectionStatement(value LexIntentFollowUpPromptRejectionStatement)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.putRejectionStatement.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptRejectionStatement">LexIntentFollowUpPromptRejectionStatement</a>

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.property.prompt">Prompt</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference">LexIntentConfirmationPromptOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.property.rejectionStatement">RejectionStatement</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference">LexIntentRejectionStatementOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.property.promptInput">PromptInput</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptPrompt">LexIntentFollowUpPromptPrompt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.property.rejectionStatementInput">RejectionStatementInput</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptRejectionStatement">LexIntentFollowUpPromptRejectionStatement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPrompt">LexIntentFollowUpPrompt</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Prompt`<sup>Required</sup> <a name="Prompt" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.property.prompt"></a>

```go
func Prompt() LexIntentConfirmationPromptOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference">LexIntentConfirmationPromptOutputReference</a>

---

##### `RejectionStatement`<sup>Required</sup> <a name="RejectionStatement" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.property.rejectionStatement"></a>

```go
func RejectionStatement() LexIntentRejectionStatementOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference">LexIntentRejectionStatementOutputReference</a>

---

##### `PromptInput`<sup>Optional</sup> <a name="PromptInput" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.property.promptInput"></a>

```go
func PromptInput() LexIntentFollowUpPromptPrompt
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptPrompt">LexIntentFollowUpPromptPrompt</a>

---

##### `RejectionStatementInput`<sup>Optional</sup> <a name="RejectionStatementInput" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.property.rejectionStatementInput"></a>

```go
func RejectionStatementInput() LexIntentFollowUpPromptRejectionStatement
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptRejectionStatement">LexIntentFollowUpPromptRejectionStatement</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.lexIntent.LexIntentFollowUpPromptOutputReference.property.internalValue"></a>

```go
func InternalValue() LexIntentFollowUpPrompt
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentFollowUpPrompt">LexIntentFollowUpPrompt</a>

---


### LexIntentFulfillmentActivityOutputReference <a name="LexIntentFulfillmentActivityOutputReference" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27/lexintent"

lexintent.NewLexIntentFulfillmentActivityOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) LexIntentFulfillmentActivityOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.putCodeHook">PutCodeHook</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.resetCodeHook">ResetCodeHook</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutCodeHook` <a name="PutCodeHook" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.putCodeHook"></a>

```go
func PutCodeHook(value LexIntentFulfillmentActivityCodeHook)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.putCodeHook.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityCodeHook">LexIntentFulfillmentActivityCodeHook</a>

---

##### `ResetCodeHook` <a name="ResetCodeHook" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.resetCodeHook"></a>

```go
func ResetCodeHook()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.property.codeHook">CodeHook</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference">LexIntentDialogCodeHookOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.property.codeHookInput">CodeHookInput</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityCodeHook">LexIntentFulfillmentActivityCodeHook</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.property.typeInput">TypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.property.type">Type</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivity">LexIntentFulfillmentActivity</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `CodeHook`<sup>Required</sup> <a name="CodeHook" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.property.codeHook"></a>

```go
func CodeHook() LexIntentDialogCodeHookOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentDialogCodeHookOutputReference">LexIntentDialogCodeHookOutputReference</a>

---

##### `CodeHookInput`<sup>Optional</sup> <a name="CodeHookInput" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.property.codeHookInput"></a>

```go
func CodeHookInput() LexIntentFulfillmentActivityCodeHook
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityCodeHook">LexIntentFulfillmentActivityCodeHook</a>

---

##### `TypeInput`<sup>Optional</sup> <a name="TypeInput" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.property.typeInput"></a>

```go
func TypeInput() *string
```

- *Type:* *string

---

##### `Type`<sup>Required</sup> <a name="Type" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.property.type"></a>

```go
func Type() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivityOutputReference.property.internalValue"></a>

```go
func InternalValue() LexIntentFulfillmentActivity
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentFulfillmentActivity">LexIntentFulfillmentActivity</a>

---


### LexIntentRejectionStatementOutputReference <a name="LexIntentRejectionStatementOutputReference" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27/lexintent"

lexintent.NewLexIntentRejectionStatementOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) LexIntentRejectionStatementOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.putMessage">PutMessage</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.resetResponseCard">ResetResponseCard</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutMessage` <a name="PutMessage" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.putMessage"></a>

```go
func PutMessage(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.putMessage.parameter.value"></a>

- *Type:* interface{}

---

##### `ResetResponseCard` <a name="ResetResponseCard" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.resetResponseCard"></a>

```go
func ResetResponseCard()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.property.message">Message</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageList">LexIntentConfirmationPromptMessageList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.property.messageInput">MessageInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.property.responseCardInput">ResponseCardInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.property.responseCard">ResponseCard</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatement">LexIntentRejectionStatement</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Message`<sup>Required</sup> <a name="Message" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.property.message"></a>

```go
func Message() LexIntentConfirmationPromptMessageList
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptMessageList">LexIntentConfirmationPromptMessageList</a>

---

##### `MessageInput`<sup>Optional</sup> <a name="MessageInput" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.property.messageInput"></a>

```go
func MessageInput() interface{}
```

- *Type:* interface{}

---

##### `ResponseCardInput`<sup>Optional</sup> <a name="ResponseCardInput" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.property.responseCardInput"></a>

```go
func ResponseCardInput() *string
```

- *Type:* *string

---

##### `ResponseCard`<sup>Required</sup> <a name="ResponseCard" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.property.responseCard"></a>

```go
func ResponseCard() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.lexIntent.LexIntentRejectionStatementOutputReference.property.internalValue"></a>

```go
func InternalValue() LexIntentRejectionStatement
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentRejectionStatement">LexIntentRejectionStatement</a>

---


### LexIntentSlotList <a name="LexIntentSlotList" id="@cdktn/provider-aws.lexIntent.LexIntentSlotList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.lexIntent.LexIntentSlotList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27/lexintent"

lexintent.NewLexIntentSlotList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) LexIntentSlotList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.lexIntent.LexIntentSlotList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentSlotList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-aws.lexIntent.LexIntentSlotList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-aws.lexIntent.LexIntentSlotList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-aws.lexIntent.LexIntentSlotList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.lexIntent.LexIntentSlotList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.lexIntent.LexIntentSlotList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.lexIntent.LexIntentSlotList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.lexIntent.LexIntentSlotList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-aws.lexIntent.LexIntentSlotList.get"></a>

```go
func Get(index *f64) LexIntentSlotOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-aws.lexIntent.LexIntentSlotList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.lexIntent.LexIntentSlotList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.lexIntent.LexIntentSlotList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.lexIntent.LexIntentSlotList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### LexIntentSlotOutputReference <a name="LexIntentSlotOutputReference" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27/lexintent"

lexintent.NewLexIntentSlotOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) LexIntentSlotOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.putValueElicitationPrompt">PutValueElicitationPrompt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.resetDescription">ResetDescription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.resetPriority">ResetPriority</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.resetResponseCard">ResetResponseCard</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.resetSampleUtterances">ResetSampleUtterances</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.resetSlotTypeVersion">ResetSlotTypeVersion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.resetValueElicitationPrompt">ResetValueElicitationPrompt</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutValueElicitationPrompt` <a name="PutValueElicitationPrompt" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.putValueElicitationPrompt"></a>

```go
func PutValueElicitationPrompt(value LexIntentSlotValueElicitationPrompt)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.putValueElicitationPrompt.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotValueElicitationPrompt">LexIntentSlotValueElicitationPrompt</a>

---

##### `ResetDescription` <a name="ResetDescription" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.resetDescription"></a>

```go
func ResetDescription()
```

##### `ResetPriority` <a name="ResetPriority" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.resetPriority"></a>

```go
func ResetPriority()
```

##### `ResetResponseCard` <a name="ResetResponseCard" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.resetResponseCard"></a>

```go
func ResetResponseCard()
```

##### `ResetSampleUtterances` <a name="ResetSampleUtterances" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.resetSampleUtterances"></a>

```go
func ResetSampleUtterances()
```

##### `ResetSlotTypeVersion` <a name="ResetSlotTypeVersion" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.resetSlotTypeVersion"></a>

```go
func ResetSlotTypeVersion()
```

##### `ResetValueElicitationPrompt` <a name="ResetValueElicitationPrompt" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.resetValueElicitationPrompt"></a>

```go
func ResetValueElicitationPrompt()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.valueElicitationPrompt">ValueElicitationPrompt</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference">LexIntentConfirmationPromptOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.descriptionInput">DescriptionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.priorityInput">PriorityInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.responseCardInput">ResponseCardInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.sampleUtterancesInput">SampleUtterancesInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.slotConstraintInput">SlotConstraintInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.slotTypeInput">SlotTypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.slotTypeVersionInput">SlotTypeVersionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.valueElicitationPromptInput">ValueElicitationPromptInput</a></code> | <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotValueElicitationPrompt">LexIntentSlotValueElicitationPrompt</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.description">Description</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.priority">Priority</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.responseCard">ResponseCard</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.sampleUtterances">SampleUtterances</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.slotConstraint">SlotConstraint</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.slotType">SlotType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.slotTypeVersion">SlotTypeVersion</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `ValueElicitationPrompt`<sup>Required</sup> <a name="ValueElicitationPrompt" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.valueElicitationPrompt"></a>

```go
func ValueElicitationPrompt() LexIntentConfirmationPromptOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentConfirmationPromptOutputReference">LexIntentConfirmationPromptOutputReference</a>

---

##### `DescriptionInput`<sup>Optional</sup> <a name="DescriptionInput" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.descriptionInput"></a>

```go
func DescriptionInput() *string
```

- *Type:* *string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `PriorityInput`<sup>Optional</sup> <a name="PriorityInput" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.priorityInput"></a>

```go
func PriorityInput() *f64
```

- *Type:* *f64

---

##### `ResponseCardInput`<sup>Optional</sup> <a name="ResponseCardInput" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.responseCardInput"></a>

```go
func ResponseCardInput() *string
```

- *Type:* *string

---

##### `SampleUtterancesInput`<sup>Optional</sup> <a name="SampleUtterancesInput" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.sampleUtterancesInput"></a>

```go
func SampleUtterancesInput() *[]*string
```

- *Type:* *[]*string

---

##### `SlotConstraintInput`<sup>Optional</sup> <a name="SlotConstraintInput" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.slotConstraintInput"></a>

```go
func SlotConstraintInput() *string
```

- *Type:* *string

---

##### `SlotTypeInput`<sup>Optional</sup> <a name="SlotTypeInput" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.slotTypeInput"></a>

```go
func SlotTypeInput() *string
```

- *Type:* *string

---

##### `SlotTypeVersionInput`<sup>Optional</sup> <a name="SlotTypeVersionInput" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.slotTypeVersionInput"></a>

```go
func SlotTypeVersionInput() *string
```

- *Type:* *string

---

##### `ValueElicitationPromptInput`<sup>Optional</sup> <a name="ValueElicitationPromptInput" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.valueElicitationPromptInput"></a>

```go
func ValueElicitationPromptInput() LexIntentSlotValueElicitationPrompt
```

- *Type:* <a href="#@cdktn/provider-aws.lexIntent.LexIntentSlotValueElicitationPrompt">LexIntentSlotValueElicitationPrompt</a>

---

##### `Description`<sup>Required</sup> <a name="Description" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.description"></a>

```go
func Description() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `Priority`<sup>Required</sup> <a name="Priority" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.priority"></a>

```go
func Priority() *f64
```

- *Type:* *f64

---

##### `ResponseCard`<sup>Required</sup> <a name="ResponseCard" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.responseCard"></a>

```go
func ResponseCard() *string
```

- *Type:* *string

---

##### `SampleUtterances`<sup>Required</sup> <a name="SampleUtterances" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.sampleUtterances"></a>

```go
func SampleUtterances() *[]*string
```

- *Type:* *[]*string

---

##### `SlotConstraint`<sup>Required</sup> <a name="SlotConstraint" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.slotConstraint"></a>

```go
func SlotConstraint() *string
```

- *Type:* *string

---

##### `SlotType`<sup>Required</sup> <a name="SlotType" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.slotType"></a>

```go
func SlotType() *string
```

- *Type:* *string

---

##### `SlotTypeVersion`<sup>Required</sup> <a name="SlotTypeVersion" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.slotTypeVersion"></a>

```go
func SlotTypeVersion() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.lexIntent.LexIntentSlotOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### LexIntentTimeoutsOutputReference <a name="LexIntentTimeoutsOutputReference" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/lexmodels/v27/lexintent"

lexintent.NewLexIntentTimeoutsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) LexIntentTimeoutsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.resetCreate">ResetCreate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.resetDelete">ResetDelete</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.resetUpdate">ResetUpdate</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetCreate` <a name="ResetCreate" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.resetCreate"></a>

```go
func ResetCreate()
```

##### `ResetDelete` <a name="ResetDelete" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.resetDelete"></a>

```go
func ResetDelete()
```

##### `ResetUpdate` <a name="ResetUpdate" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.resetUpdate"></a>

```go
func ResetUpdate()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.property.createInput">CreateInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.property.deleteInput">DeleteInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.property.updateInput">UpdateInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.property.create">Create</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.property.delete">Delete</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.property.update">Update</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `CreateInput`<sup>Optional</sup> <a name="CreateInput" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.property.createInput"></a>

```go
func CreateInput() *string
```

- *Type:* *string

---

##### `DeleteInput`<sup>Optional</sup> <a name="DeleteInput" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.property.deleteInput"></a>

```go
func DeleteInput() *string
```

- *Type:* *string

---

##### `UpdateInput`<sup>Optional</sup> <a name="UpdateInput" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.property.updateInput"></a>

```go
func UpdateInput() *string
```

- *Type:* *string

---

##### `Create`<sup>Required</sup> <a name="Create" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.property.create"></a>

```go
func Create() *string
```

- *Type:* *string

---

##### `Delete`<sup>Required</sup> <a name="Delete" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.property.delete"></a>

```go
func Delete() *string
```

- *Type:* *string

---

##### `Update`<sup>Required</sup> <a name="Update" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.property.update"></a>

```go
func Update() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-aws.lexIntent.LexIntentTimeoutsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---



